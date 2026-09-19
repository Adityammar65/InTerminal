/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
import useTerminal from "../hooks/useTerminal";

const TerminalContext = createContext(null);

// TerminalProvider
export function TerminalProvider({ children }) {
  const terminal = useTerminal();

  return (
    <TerminalContext.Provider value={terminal}>
      {children}
    </TerminalContext.Provider>
  );
}

// useTerminalContext
export function useTerminalContext() {
  return useContext(TerminalContext);
}
