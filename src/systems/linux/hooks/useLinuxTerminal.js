import { useState, useMemo, useCallback } from "react";
import LinuxVirtualFS from "../engine/LinuxVirtualFS";
import LinuxExecutor from "../engine/LinuxExecutor";
import linuxFS from "../filesystem/linuxFS";

// useLinuxTerminal
export default function useLinuxTerminal() {
  const fs = useMemo(() => new LinuxVirtualFS(linuxFS), []);
  const executor = useMemo(() => new LinuxExecutor(fs), [fs]);

  const [history, setHistory] = useState([]);

  // executeCommand
  const executeCommand = useCallback((input) => {
    if (!input.trim()) return;

    const result = executor.execute(input);

    if (result?.type === "clear") {
      setHistory([]);
      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        input,
        output: result,
      },
    ]);
  }, [executor]);

  return {
    history,
    executeCommand,
    fs,
    executor,
  };
}
