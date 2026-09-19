/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo } from "react";
import LinuxVirtualFS from "../engine/LinuxVirtualFS";
import LinuxExecutor from "../engine/LinuxExecutor";
import linuxFS from "../filesystem/linuxFS";

const LinuxTerminalContext = createContext(null);

// LinuxTerminalProvider
export function LinuxTerminalProvider({ children }) {
  const fs = useMemo(() => new LinuxVirtualFS(linuxFS), []);
  const executor = useMemo(() => new LinuxExecutor(fs), [fs]);

  const value = useMemo(() => ({ fs, executor }), [fs, executor]);

  return (
    <LinuxTerminalContext.Provider value={value}>
      {children}
    </LinuxTerminalContext.Provider>
  );
}

// useLinuxTerminalContext
export function useLinuxTerminalContext() {
  const ctx = useContext(LinuxTerminalContext);
  if (!ctx) throw new Error("useLinuxTerminalContext must be used within LinuxTerminalProvider");
  return ctx;
}

export default LinuxTerminalContext;
