import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import windowsFS from "../../data/filesystem/windows";
import VirtualFS from "../../engine/virtualFS";
import CommandExecutor from "../../engine/CommandExecutor";

export default function Terminal({ config, onExit }) {
  const terminalRef = useRef(null);
  const navigate = useNavigate();

  const fsRef = useRef(new VirtualFS(windowsFS));
  const executorRef = useRef(new CommandExecutor(fsRef.current));

  const [command, setCommand] = useState("");
  const [cursorPosition, setCursorPosition] = useState(0);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const [currentPath, setCurrentPath] = useState(fsRef.current.pwd());

  const [history, setHistory] = useState([
    {
      type: "banner",
      output: [config.version, "Welcome to InTerminal.", ""],
    },
  ]);

  useEffect(() => {
    terminalRef.current?.focus();
  }, []);

  const execute = () => {
    const input = command.trim();

    if (input) {
      setCommandHistory((prev) => [...prev, input]);
      setHistoryIndex(-1);
    }

    if (!input) {
      setHistory((prev) => [
        ...prev,
        {
          type: "command",
          prompt: currentPath + ">",
          command: "",
        },
      ]);

      return;
    }

    const result = executorRef.current.execute(input);

    if (result.type === "ping") {
      setHistory((prev) => [
        ...prev,
        {
          type: "command",
          prompt: currentPath + ">",
          command: input,
        },
      ]);

      let delay = 0;

      const add = (line) => {
        setHistory((prev) => [
          ...prev,
          {
            type: "output",
            output: [line],
          },
        ]);
      };

      setTimeout(() => {
        add(`Pinging ${result.host} [${result.ip}] with 32 bytes of data:`);
      }, delay);

      delay += 1000;

      result.replies.forEach((reply) => {
        setTimeout(() => {
          add(
            `Reply from ${result.ip}: bytes=32 time=${reply.time} TTL=${reply.ttl}`,
          );
        }, delay);

        delay += 1000;
      });

      setTimeout(() => {
        add("");

        add(`Ping statistics for ${result.ip}:`);

        add("    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),");

        add("Approximate round trip times in milli-seconds:");

        add("    Minimum = 1ms, Maximum = 3ms, Average = 2ms");
      }, delay);

      setCommand("");
      setCursorPosition(0);

      return;
    }

    if (result.type === "reboot") {
      setHistory((prev) => [
        ...prev,
        {
          type: "command",
          prompt: currentPath + ">",
          command: input,
        },
      ]);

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
        setTimeout(() => {
          setHistory((prev) => [
            ...prev,
            {
              type: "output",
              output: [line],
            },
          ]);

          if (index === lines.length - 1) {
            setTimeout(() => {
              window.location.reload();
            }, 1000);
          }
        }, delay);

        delay += 1000;
      });

      setCommand("");
      setCursorPosition(0);

      return;
    }

    if (result.type === "exit") {
      navigate("/", {
        replace: true,
      });

      return;
    }

    setCurrentPath(fsRef.current.pwd());

    if (result.type === "clear") {
      setHistory([]);
      setCommand("");
      setCursorPosition(0);

      requestAnimationFrame(() => {
        terminalRef.current?.focus();
      });

      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        type: "command",
        prompt: currentPath + ">",
        command: input,
      },
      {
        type: "output",
        output: result,
      },
    ]);

    setCommand("");
    setCursorPosition(0);
  };

  const handleKeyDown = (e) => {
    e.preventDefault();

    switch (e.key) {
      case "Backspace": {
        if (cursorPosition === 0) return;

        setCommand(
          command.slice(0, cursorPosition - 1) + command.slice(cursorPosition),
        );

        setCursorPosition(cursorPosition - 1);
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
        execute();
        return;

      case "ArrowUp": {
        if (commandHistory.length === 0) return;

        const newIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);

        setHistoryIndex(newIndex);

        const cmd = commandHistory[newIndex];

        setCommand(cmd);
        setCursorPosition(cmd.length);

        return;
      }

      case "ArrowDown": {
        if (commandHistory.length === 0) return;

        if (historyIndex === -1) return;

        const newIndex = historyIndex + 1;

        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCommand("");
          setCursorPosition(0);
        } else {
          const cmd = commandHistory[newIndex];

          setHistoryIndex(newIndex);
          setCommand(cmd);
          setCursorPosition(cmd.length);
        }

        return;
      }

      default:
        if (e.key.length === 1) {
          setCommand(
            command.slice(0, cursorPosition) +
              e.key +
              command.slice(cursorPosition),
          );

          setCursorPosition(cursorPosition + 1);
        }
    }
  };

  return (
    <div
      ref={terminalRef}
      tabIndex={0}
      onClick={() => terminalRef.current?.focus()}
      onKeyDown={handleKeyDown}
      className="h-full rounded-3xl border border-white/10 bg-zinc-900/60 backdrop-blur-xl overflow-hidden flex flex-col outline-none"
    >
      {/* Header */}
      <div className="border-b border-white/10 px-6 py-4 flex justify-between">
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>

        <span className="text-sm text-zinc-400">{config.shortName}</span>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-auto p-6 font-terminal text-sm">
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

          if (item.type === "command") {
            return (
              <div key={index} className="flex">
                <span className="text-green-500">{item.prompt}</span>

                <span className="ml-2 text-white whitespace-pre">
                  {item.command}
                </span>
              </div>
            );
          }

          if (item.type === "output") {
            return (
              <div key={index} className="mb-2">
                {Array.isArray(item.output) ? (
                  item.output.map((line, i) => (
                    <div key={i} className="text-zinc-300 whitespace-pre">
                      {line}
                    </div>
                  ))
                ) : (
                  <div className="text-zinc-300">{item.output}</div>
                )}
              </div>
            );
          }

          return null;
        })}

        {/* Current Line */}
        <div className="flex items-center">
          <span className="text-green-500">{currentPath}&gt;</span>

          <div className="ml-2 flex items-center whitespace-pre text-white">
            <span>{command.slice(0, cursorPosition)}</span>

            <span
              className="
        inline-block
        w-[2px]
        h-5
        bg-white
        animate-pulse
        mx-[1px]
      "
            />

            <span>{command.slice(cursorPosition)}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 px-6 py-3 flex justify-between text-xs text-zinc-500">
        <span>{currentPath}</span>

        <span>Beginner</span>
      </div>
    </div>
  );
}
