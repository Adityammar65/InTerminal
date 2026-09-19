import { useState, useMemo, useCallback } from "react";
import VirtualFS from "../engine/virtualFS";
import CommandExecutor from "../engine/CommandExecutor";

// useTerminal
export default function useTerminal() {
  const fs = useMemo(() => new VirtualFS(), []);
  const executor = useMemo(() => new CommandExecutor(fs), [fs]);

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
  };
}
