/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo } from "react";
import MacVirtualFS from "../engine/MacVirtualFS";
import MacExecutor from "../engine/MacExecutor";
import macosFS from "../filesystem/macosFS";

const MacTerminalContext = createContext(null);

// MacTerminalProvider
export function MacTerminalProvider({ children }) {
  const fs = useMemo(() => new MacVirtualFS(macosFS), []);
  const executor = useMemo(() => new MacExecutor(fs), [fs]);

  const value = useMemo(() => ({ fs, executor }), [fs, executor]);

  return (
    <MacTerminalContext.Provider value={value}>
      {children}
    </MacTerminalContext.Provider>
  );
}

// useMacTerminalContext
export function useMacTerminalContext() {
  const ctx = useContext(MacTerminalContext);
  if (!ctx) throw new Error("useMacTerminalContext must be used within MacTerminalProvider");
  return ctx;
}

export default MacTerminalContext;
