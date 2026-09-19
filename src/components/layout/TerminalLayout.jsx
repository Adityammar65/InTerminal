import { memo } from "react";
import ChallengePanel from "../guide/ChallengePanel";
import SandboxPanel from "../guide/SandboxPanel";

import WindowsTerminal from "../../systems/windows/components/WindowsTerminal";
import LinuxTerminal from "../../systems/linux/components/LinuxTerminal";
import MacTerminal from "../../systems/macos/components/MacTerminal";
import { WindowsTerminalProvider } from "../../systems/windows/context/WindowsTerminalContext";
import { LinuxTerminalProvider } from "../../systems/linux/context/LinuxTerminalContext";
import { MacTerminalProvider } from "../../systems/macos/context/MacTerminalContext";

import windows from "../../config/windows";
import linux from "../../config/linux";
import macos from "../../config/macos";

const configs = {
  windows,
  linux,
  macos,
};

// getTerminal
const getTerminal = (terminal) => {
  switch (terminal) {
    case "windows":
      return { Component: WindowsTerminal, Provider: WindowsTerminalProvider };
    case "linux":
      return { Component: LinuxTerminal, Provider: LinuxTerminalProvider };
    case "macos":
      return { Component: MacTerminal, Provider: MacTerminalProvider };
    default:
      return { Component: WindowsTerminal, Provider: WindowsTerminalProvider };
  }
};

// TerminalLayout
function TerminalLayout({ terminal, mode }) {
  const config = configs[terminal];
  const { Component, Provider } = getTerminal(terminal);

  return (
    <main className="min-h-screen bg-zinc-950 p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">{config.name}</h1>

          <p className="mt-2 text-zinc-400 capitalize">{mode} Mode</p>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-8">
            <Provider>
              <Component config={config} mode={mode} />
            </Provider>
          </div>

          <div className="col-span-4">
            {mode === "challenge" ? (
              <ChallengePanel config={config} />
            ) : (
              <SandboxPanel config={config} />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default memo(TerminalLayout);
