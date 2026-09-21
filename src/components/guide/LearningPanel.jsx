import { memo } from "react";
import {
  HiBookOpen,
  HiLightBulb,
  HiCodeBracket,
  HiAcademicCap,
} from "react-icons/hi2";
import WindowsLesson1Panel from "./windows/WindowsLesson1Panel";

// LearningPanel - dispatcher: Windows gets interactive lessons, others show pending
function LearningPanel({ config, lesson, completed, lessonCompleted, onNext }) {
  if (config?.id === "windows") {
    // if lesson not yet available (3-8), show upcoming placeholder but keep panel structure
    if (lesson && lesson.id > 2) {
      return (
        <aside className="h-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 flex flex-col items-center justify-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 mb-4">
            <HiAcademicCap className="text-2xl text-amber-400" />
          </div>
          <h2 className="text-lg font-semibold text-white">{lesson.title}</h2>
          <p className="mt-2 text-sm text-zinc-400">This lesson is coming soon.</p>
          <p className="mt-1 text-xs text-zinc-500">8 lessons planned — stay tuned.</p>
        </aside>
      );
    }
    return (
      <WindowsLesson1Panel
        config={config}
        lesson={lesson}
        completed={completed}
        lessonCompleted={lessonCompleted}
        onNext={onNext}
      />
    );
  }

  const terminal = config?.name || "Terminal";

  return (
    <aside className="h-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
          <HiAcademicCap className="text-2xl text-amber-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">Learning Mode</h2>
          <p className="text-sm text-zinc-400">{terminal}</p>
        </div>
      </div>

      {/* What You'll Learn */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="mb-3 flex items-center gap-2 text-amber-400">
          <HiLightBulb />
          <span className="font-medium">What You'll Learn</span>
        </div>
        <ul className="list-disc list-inside space-y-1 text-sm leading-7 text-zinc-400">
          <li>Understand core terminal concepts step by step</li>
          <li>See syntax and examples before you type</li>
          <li>Practice at your own pace without scoring</li>
        </ul>
      </div>

      {/* Concept */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="mb-3 flex items-center gap-2 text-amber-400">
          <HiBookOpen />
          <span className="font-medium">Concept</span>
        </div>
        <p className="text-sm leading-7 text-zinc-400">
          Learning Mode explains each command with context, describes what it
          does, and shows you how to use it. Follow the guide on the left and
          try the examples in the terminal.
        </p>
      </div>

      {/* Syntax */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="mb-3 flex items-center gap-2 text-amber-400">
          <HiCodeBracket />
          <span>Syntax</span>
        </div>
        <code className="font-terminal text-sm text-amber-300">
          help [command]
        </code>
        <p className="mt-2 text-sm leading-7 text-zinc-400">
          Type <span className="text-zinc-200">help</span> to list commands, or{" "}
          <span className="text-zinc-200">[command] -h</span> for a quick guide.
        </p>
      </div>

      {/* Example */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
        <h3 className="mb-3 font-medium text-white">Try It</h3>
        <div className="space-y-2 font-terminal text-sm text-amber-300">
          <div>help</div>
          <div>dir -h</div>
          <div>help mkdir</div>
        </div>
      </div>

      {/* Tip */}
      <div className="mt-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
        <h3 className="mb-2 font-semibold text-amber-400">Tip</h3>
        <p className="text-sm leading-7 text-zinc-300">
          There is no pass/fail here. Explore freely — use{" "}
          <code className="rounded bg-black/40 px-1.5 py-0.5 font-terminal text-amber-300">
            reboot
          </code>{" "}
          to reset and{" "}
          <code className="rounded bg-black/40 px-1.5 py-0.5 font-terminal text-amber-300">
            exit
          </code>{" "}
          to return.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4 text-center">
        <p className="text-sm text-zinc-400">Learning for {terminal} is coming soon.</p>
        <p className="mt-1 text-xs text-zinc-500">Windows Lesson 1 is available — try it there.</p>
      </div>
    </aside>
  );
}

export default memo(LearningPanel);
