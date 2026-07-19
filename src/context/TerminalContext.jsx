import { createContext, useContext } from "react";
import useTerminal from "../hooks/useTerminal";

const TerminalContext = createContext(null);

export function TerminalProvider({ children }) {
  const terminal = useTerminal();

  return (
    <TerminalContext.Provider value={terminal}>
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminalContext() {
  return useContext(TerminalContext);
}
