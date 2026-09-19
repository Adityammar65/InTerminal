import { memo } from "react";
import {
  HiFlag,
  HiBookOpen,
  HiCodeBracket,
  HiCheckBadge,
} from "react-icons/hi2";

// ChallengePanel
function ChallengePanel({ terminal }) {
  return (
    <aside className="h-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
          <HiFlag className="text-2xl text-green-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">Challenge Mode</h2>

          <p className="text-sm text-zinc-400 capitalize">
            {terminal} Terminal
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-8">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-zinc-300">Mission Progress</span>

          <span className="text-green-400">1 / 12</span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[8%] rounded-full bg-green-400"></div>
        </div>
      </div>

      {/* Learn */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="mb-3 flex items-center gap-2 text-green-400">
          <HiBookOpen />
          <span>Learn</span>
        </div>

        <p className="text-sm leading-7 text-zinc-400">
          Display the contents of the current directory.
        </p>
      </div>

      {/* Syntax */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="mb-3 flex items-center gap-2 text-green-400">
          <HiCodeBracket />
          <span>Syntax</span>
        </div>

        <code className="font-terminal text-green-300">dir [path]</code>
      </div>

      {/* Example */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
        <h3 className="mb-3 font-medium text-white">Example</h3>

        <div className="space-y-2 font-terminal text-sm text-green-300">
          <div>dir</div>

          <div>dir Desktop</div>
        </div>
      </div>

      {/* Objective */}
      <div className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/5 p-4">
        <h3 className="mb-3 font-semibold text-green-400">Objective</h3>

        <p className="text-sm text-zinc-300">Type the following command:</p>

        <code className="mt-3 block rounded-lg bg-black/40 px-3 py-2 font-terminal text-green-300">
          dir
        </code>
      </div>

      {/* Reward */}
      <div className="mt-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-4">
        <div className="flex items-center gap-2 text-yellow-400">
          <HiCheckBadge />
          <span>Reward</span>
        </div>

        <p className="mt-3 text-sm text-zinc-300">+20 XP</p>
      </div>
    </aside>
  );
}

export default memo(ChallengePanel);
