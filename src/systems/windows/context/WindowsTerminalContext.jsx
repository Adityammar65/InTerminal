/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo } from "react";
import WindowsVirtualFS from "../engine/WindowsVirtualFS";
import WindowsExecutor from "../engine/WindowsExecutor";
import windowsFS from "../filesystem/windowsFS";

const WindowsTerminalContext = createContext(null);

// WindowsTerminalProvider
export function WindowsTerminalProvider({ children }) {
  const fs = useMemo(() => new WindowsVirtualFS(windowsFS), []);
  const executor = useMemo(() => new WindowsExecutor(fs), [fs]);

  const value = useMemo(() => ({ fs, executor }), [fs, executor]);

  return (
    <WindowsTerminalContext.Provider value={value}>
      {children}
    </WindowsTerminalContext.Provider>
  );
}

// useWindowsTerminalContext
export function useWindowsTerminalContext() {
  const ctx = useContext(WindowsTerminalContext);
  if (!ctx) throw new Error("useWindowsTerminalContext must be used within WindowsTerminalProvider");
  return ctx;
}

export default WindowsTerminalContext;
