import { useState, useMemo, useCallback } from "react";
import WindowsVirtualFS from "../engine/WindowsVirtualFS";
import WindowsExecutor from "../engine/WindowsExecutor";
import windowsFS from "../filesystem/windowsFS";

// useWindowsTerminal
export default function useWindowsTerminal() {
  const fs = useMemo(() => new WindowsVirtualFS(windowsFS), []);
  const executor = useMemo(() => new WindowsExecutor(fs), [fs]);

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
