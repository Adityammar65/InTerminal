import { useState, useMemo } from "react";
import VirtualFS from "../engine/virtualFS";
import CommandExecutor from "../engine/CommandExecutor";

export default function useTerminal() {
  const fs = useMemo(() => new VirtualFS(), []);
  const executor = useMemo(() => new CommandExecutor(fs), [fs]);

  const [history, setHistory] = useState([]);

  const executeCommand = (input) => {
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
  };

  return {
    history,
    executeCommand,
    fs,
  };
}
