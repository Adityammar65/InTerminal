import { memo } from "react";
import {
  HiCommandLine,
  HiInformationCircle,
} from "react-icons/hi2";

// eslint-disable-next-line no-unused-vars
const commands = [
  "help",
  "dir",
  "cd",
  "mkdir",
  "rmdir",
  "echo",
  "cls",
  "copy",
  "move",
  "rename",
  "del",
  "tree",
];

// SandboxPanel
function SandboxPanel({ terminal }) {
  return (
    <aside className="h-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
          <HiCommandLine className="text-2xl text-green-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">Sandbox Mode</h2>

          <p className="text-sm text-zinc-400 capitalize">
            {terminal} Terminal
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="mb-3 flex items-center gap-2 text-green-400">
          <HiInformationCircle />
          <span className="font-medium">About Sandbox</span>
        </div>

        <p className="text-sm leading-7 text-zinc-400">
          Practice commands freely without affecting your progress. There are no
          missions, scores, or restrictions.
        </p>

        <br />

        <p className="text-sm leading-7 text-zinc-400">
          Here's some notes: <br />
          Type exit to return. <br />
          Type reboot to restart the session. <br />
          Type [command] ? to see the command guides <br />
          Run help to see the short guides
        </p>
      </div>
    </aside>
  );
}

export default memo(SandboxPanel);
