import Terminal from "../terminal/Terminal";
import ChallengePanel from "../guide/ChallengePanel";
import SandboxPanel from "../guide/SandboxPanel";

import windows from "../../config/windows";
import linux from "../../config/linux";
import macos from "../../config/macos";

const configs = {
  windows,
  linux,
  macos,
};

export default function TerminalLayout({ terminal, mode }) {
  const config = configs[terminal];

  return (
    <main className="min-h-screen bg-zinc-950 p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">{config.name}</h1>

          <p className="mt-2 text-zinc-400 capitalize">{mode} Mode</p>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-8">
            <Terminal config={config} mode={mode} />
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
