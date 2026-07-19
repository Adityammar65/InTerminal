import {
  HiCommandLine,
  HiInformationCircle,
  HiSparkles,
} from "react-icons/hi2";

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

export default function SandboxPanel({ terminal }) {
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
          Hint! <br />
          Type exit to return. <br />
          Type reboot to restart the session.
        </p>
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center gap-2 text-white">
          <HiSparkles className="text-green-400" />

          <h3 className="font-semibold">Quick Commands</h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {commands.map((command) => (
            <div
              key={command}
              className="
                rounded-xl
                border
                border-white/10
                bg-white/5
                px-3
                py-2
                text-center
                font-terminal
                text-sm
                text-green-400
              "
            >
              {command}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-green-500/20 bg-green-500/5 p-4">
        <h4 className="mb-2 font-semibold text-green-400">Tips</h4>

        <ul className="space-y-2 text-sm text-zinc-400">
          <li>
            • Try typing <code>help</code>
          </li>

          <li>
            • Create folders using <code>mkdir</code>
          </li>

          <li>
            • Clear the screen with <code>cls</code>
          </li>

          <li>• Explore safely without losing progress</li>
        </ul>
      </div>
    </aside>
  );
}
