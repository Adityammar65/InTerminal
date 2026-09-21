import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import linuxFS from "../filesystem/linuxFS";
import LinuxVirtualFS from "../engine/LinuxVirtualFS";
import LinuxExecutor from "../engine/LinuxExecutor";
import syntaxHighlight from "../utils/syntaxHighlight";

// isScrolledToBottom
const isScrolledToBottom = (element) =>
  Math.abs(element.scrollTop + element.clientHeight - element.scrollHeight) < 4;

// formatLinuxPrompt
const formatLinuxPrompt = (path) => {
  const display = path === "/home/InTerminal" ? "~" : path.replace("/home/InTerminal", "~");
  return `InTerminal@linux:${display}$`;
};

// LinuxTerminal
export default function LinuxTerminal({ config, mode }) {
  const displayMode = mode ? mode.charAt(0).toUpperCase() + mode.slice(1) : "Sandbox";
  const outputRef = useRef(null);
  const terminalRef = useRef(null);
  const navigate = useNavigate();

  const fs = useMemo(() => new LinuxVirtualFS(linuxFS), []);
  const executor = useMemo(() => new LinuxExecutor(fs), [fs]);
  const nextBlockIdRef = useRef(0);
  const shouldAutoScrollRef = useRef(true);
  const timersRef = useRef([]);

  const [command, setCommand] = useState("");
  const [cursorPosition, setCursorPosition] = useState(0);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [currentPath, setCurrentPath] = useState(() => fs.pwd());
  const [history, setHistory] = useState([
    {
      type: "banner",
      output: [config.version, "Welcome to InTerminal.", ""],
    },
  ]);

  useEffect(() => {
    terminalRef.current?.focus();
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    const output = outputRef.current;
    if (!output || !shouldAutoScrollRef.current) return;
    requestAnimationFrame(() => {
      output.scrollTop = output.scrollHeight;
    });
  }, [history]);

  // scrollToTyping - viewport follows typing
  useEffect(() => {
    const output = outputRef.current;
    if (!output) return;
    shouldAutoScrollRef.current = true;
    requestAnimationFrame(() => {
      output.scrollTop = output.scrollHeight;
    });
  }, [command, cursorPosition]);

  // getNextBlockId
  const getNextBlockId = useCallback(() => ++nextBlockIdRef.current, []);

  // appendCommandBlock
  const appendCommandBlock = useCallback((prompt, text, initialOutput = []) => {
    const output = Array.isArray(initialOutput)
      ? initialOutput
      : [initialOutput];

    setHistory((prev) => [
      ...prev,
      {
        id: getNextBlockId(),
        type: "block",
        command: {
          prompt,
          text,
        },
        output,
      },
    ]);
  }, [getNextBlockId]);

  // appendToLastBlockOutput
  const appendToLastBlockOutput = useCallback((lines) => {
    const output = Array.isArray(lines) ? lines : [lines];

    setHistory((prev) => {
      const next = [...prev];
      const last = next[next.length - 1];
      if (!last || last.type !== "block") return prev;

      next[next.length - 1] = {
        ...last,
        output: [...last.output, ...output],
      };

      return next;
    });
  }, []);

  // resetInput
  const resetInput = useCallback(() => {
    setCommand("");
    setCursorPosition(0);
    setHistoryIndex(-1);
  }, []);

  // updateCurrentPath
  const updateCurrentPath = useCallback(() => {
    setCurrentPath(fs.pwd());
  }, [fs]);

  // handlePing
  const handlePing = useCallback((result) => {
    appendToLastBlockOutput(
      `Pinging ${result.host} [${result.ip}] with 32 bytes of data:`,
    );

    let delay = 1000;
    result.replies.forEach((reply) => {
      const id = setTimeout(() => {
        appendToLastBlockOutput(
          `Reply from ${result.ip}: bytes=32 time=${reply.time} TTL=${reply.ttl}`,
        );
      }, delay);
      timersRef.current.push(id);
      delay += 1000;
    });

    const id = setTimeout(() => {
      appendToLastBlockOutput([
        "",
        `Ping statistics for ${result.ip}:`,
        "    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),",
        "Approximate round trip times in milli-seconds:",
        "    Minimum = 1ms, Maximum = 3ms, Average = 2ms",
      ]);
    }, delay);
    timersRef.current.push(id);
  }, [appendToLastBlockOutput]);

  // handleReboot
  const handleReboot = useCallback(() => {
    const lines = [
      "Restarting session...",
      "",
      "Stopping virtual services...",
      "Saving session...",
      "Unmounting virtual filesystem...",
      "Reloading shell...",
      "",
      "Restarting...",
    ];

    let delay = 1000;
    lines.forEach((line, index) => {
      const id = setTimeout(() => {
        appendToLastBlockOutput(line);
        if (index === lines.length - 1) {
          const rid = setTimeout(() => {
            window.location.reload();
          }, 1000);
          timersRef.current.push(rid);
        }
      }, delay);
      timersRef.current.push(id);
      delay += 1000;
    });
  }, [appendToLastBlockOutput]);

  // executeCommand
  const executeCommand = useCallback(() => {
    const input = command.trim();

    setCommandHistory((prev) => (input ? [...prev, input] : prev));
    const promptPath = formatLinuxPrompt(currentPath);
    const result = executor.execute(input);

    if (result.type === "exit") {
      navigate("/", { replace: true });
      return;
    }

    if (result.type === "clear") {
      setHistory([]);
      resetInput();
      return;
    }



    if (!input) {
      appendCommandBlock(promptPath, "", []);
      resetInput();
      return;
    }

    if (result.type === "ping") {
      appendCommandBlock(promptPath, input, []);
      handlePing(result);
      resetInput();
      return;
    }

    if (result.type === "reboot") {
      appendCommandBlock(promptPath, input, []);
      handleReboot();
      resetInput();
      return;
    }

    appendCommandBlock(promptPath, input, result);
    updateCurrentPath();
    resetInput();
  }, [command, currentPath, navigate, appendCommandBlock, handlePing, handleReboot, updateCurrentPath, resetInput, executor]);

  // handlePaste - device clipboard paste (from guide panel Copy)
  const handlePaste = useCallback(
    (event) => {
      event.preventDefault();
      const text = event.clipboardData.getData("text");
      if (!text) return;
      const sanitized = text.replace(/\r\n/g, "\n").split("\n")[0];
      if (!sanitized) return;
      const before = command.slice(0, cursorPosition);
      const after = command.slice(cursorPosition);
      const next = before + sanitized + after;
      setCommand(next);
      setCursorPosition(before.length + sanitized.length);
    },
    [command, cursorPosition]
  );

  // handleKeyDown
  const handleKeyDown = useCallback((event) => {
    if (event.ctrlKey || event.metaKey) return;
    event.preventDefault();

    switch (event.key) {
      case "Backspace": {
        if (cursorPosition === 0) return;
        setCommand(
          command.slice(0, cursorPosition - 1) + command.slice(cursorPosition),
        );
        setCursorPosition((prev) => prev - 1);
        return;
      }

      case "Delete": {
        if (cursorPosition >= command.length) return;
        setCommand(
          command.slice(0, cursorPosition) + command.slice(cursorPosition + 1),
        );
        return;
      }

      case "ArrowLeft":
        setCursorPosition((prev) => Math.max(0, prev - 1));
        return;

      case "ArrowRight":
        setCursorPosition((prev) => Math.min(command.length, prev + 1));
        return;

      case "Home":
        setCursorPosition(0);
        return;

      case "End":
        setCursorPosition(command.length);
        return;

      case "Enter":
        executeCommand();
        return;

      case "ArrowUp": {
        if (commandHistory.length === 0) return;
        const nextIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        const nextCommand = commandHistory[nextIndex];
        setCommand(nextCommand);
        setCursorPosition(nextCommand.length);
        return;
      }

      case "ArrowDown": {
        if (commandHistory.length === 0 || historyIndex === -1) return;
        const nextIndex = historyIndex + 1;
        if (nextIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCommand("");
          setCursorPosition(0);
        } else {
          const nextCommand = commandHistory[nextIndex];
          setHistoryIndex(nextIndex);
          setCommand(nextCommand);
          setCursorPosition(nextCommand.length);
        }
        return;
      }

      default: {
        if (event.key.length !== 1) return;
        setCommand(
          command.slice(0, cursorPosition) +
            event.key +
            command.slice(cursorPosition),
        );
        setCursorPosition((prev) => prev + 1);
      }
    }
  }, [command, cursorPosition, commandHistory, historyIndex, executeCommand]);

  // handleOutputScroll
  const handleOutputScroll = useCallback((event) => {
    shouldAutoScrollRef.current = isScrolledToBottom(event.currentTarget);
  }, []);

  // handleTerminalClick
  const handleTerminalClick = useCallback(() => {
    terminalRef.current?.focus();
  }, []);

  const beforeCursor = useMemo(() => syntaxHighlight(command.slice(0, cursorPosition)), [command, cursorPosition]);
  const afterCursor = useMemo(() => syntaxHighlight(command.slice(cursorPosition)), [command, cursorPosition]);

  return (
    <div
      ref={terminalRef}
      tabIndex={0}
      onClick={handleTerminalClick}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      className="
 h-full
 min-h-0
 rounded-3xl
 border
 border-white/10
 bg-zinc-900/60
 backdrop-blur-xl
 overflow-hidden
 flex
 flex-col
 outline-none
 "
    >
      {/* Header */}
      <div className="shrink-0 border-b border-white/10 px-6 py-4 flex justify-between">
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-sm text-zinc-400">{config.shortName}</span>
      </div>

      {/* Body */}
      <div
        ref={outputRef}
        onScroll={handleOutputScroll}
        className="
        flex-1
        overflow-y-auto
        overflow-x-hidden
        px-6
        pt-6
        pb-16
        font-terminal
        text-sm
        scroll-smooth
    "
      >
        {history.map((item, index) => {
          if (item.type === "banner") {
            return (
              <div key={index} className="mb-4">
                {item.output.map((line, i) => (
                  <div key={i} className="text-zinc-400">
                    {line}
                  </div>
                ))}
              </div>
            );
          }

          if (item.type === "block") {
            return (
              <div key={item.id} className="mb-2">
                <div className="flex">
                  <span className="text-green-500">
                    {item.command.prompt}
                  </span>
                  <span className="ml-2 text-white whitespace-pre">
                    {syntaxHighlight(item.command.text)}{" "}
                  </span>
                </div>
                {item.output.map((line, i) => (
                  <div key={i} className="text-zinc-300 whitespace-pre">
                    {line}
                  </div>
                ))}
              </div>
            );
          }

          return null;
        })}

        {/* Current Line */}
        <div className="flex items-center min-h-6">
          <span className="text-green-500">{formatLinuxPrompt(currentPath)}</span>
          <div className="ml-2 flex items-center whitespace-pre text-white">
            <span>{beforeCursor}</span>
            <span className="inline-block w-[2px] h-5 bg-white animate-pulse mx-[1px]" />
            <span>{afterCursor}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-white/10 px-6 py-3 flex justify-between text-xs text-zinc-500">
        <span>{currentPath}</span>
        <span className="capitalize">{displayMode}</span>
      </div>
    </div>
  );
}
