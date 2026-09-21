import { memo, useState, useCallback, useEffect } from "react";
import { HiAcademicCap, HiSparkles } from "react-icons/hi2";
import ChallengePanel from "../guide/ChallengePanel";
import SandboxPanel from "../guide/SandboxPanel";
import LearningPanel from "../guide/LearningPanel";
import { windowsLesson1, windowsLessonsMap } from "../../data/lessons/windows";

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

  // Interactive learning state (Windows, any order, sandbox-like, separate checks, reset on refresh)
  const isWindowsLearning = terminal === "windows" && mode === "learning";
  const [lessonId, setLessonId] = useState(1);
  const lesson = windowsLessonsMap[lessonId] || windowsLesson1;
  const tasks = lesson.tasks;
  const [completed, setCompleted] = useState(() => new Set());
  const [lessonCompleted, setLessonCompleted] = useState(false);

  // reset progress when switching lessons
  useEffect(() => {
    setCompleted(new Set());
    setLessonCompleted(false);
  }, [lessonId]);

  // helper: check if terminal result indicates success (no error) — future-proof for any command
  const isSuccess = useCallback((result) => {
    if (!result) return true;
    if (!Array.isArray(result)) return true; // clear/ping/reboot type or success object
    if (result.length === 0) return true;
    const first = String(result[0] || "").toLowerCase();
    const errPatterns = [
      "the system cannot find",
      "is not recognized as an internal",
      "file not found",
      "invalid switch",
      "no help available",
      "a subdirectory or file",
      "the syntax of the command is incorrect",
      "cannot find the path",
      "access is denied",
      "the directory is not empty",
      "already exists",
    ];
    return !errPatterns.some((p) => first.includes(p));
  }, []);

  const handleCommand = useCallback(
    (input, result) => {
      if (!isWindowsLearning) return;
      // only count if terminal says success (no error line)
      if (!isSuccess(result)) return;
      const trimmed = input.trim();
      setCompleted((prev) => {
        if (lessonCompleted) return prev;
        let changed = false;
        const next = new Set(prev);
        tasks.forEach((t) => {
          if (t.test.test(trimmed) && !next.has(t.id)) {
            next.add(t.id);
            changed = true;
          }
        });
        if (changed) {
          if (next.size === tasks.length) {
            setLessonCompleted(true);
          }
          return next;
        }
        return prev;
      });
    },
    [isWindowsLearning, lessonCompleted, tasks, isSuccess]
  );

  useEffect(() => {
    if (!isWindowsLearning) return;
    const handler = (e) => {
      if (completed.size > 0 && !lessonCompleted) {
        e.preventDefault();
        e.returnValue = "Your lesson progress will be lost on refresh. Are you sure you want to leave?";
        return e.returnValue;
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isWindowsLearning, completed, lessonCompleted]);

  const handleNext = useCallback(() => {
    if (lessonId < 8) {
      const nextId = lessonId + 1;
      const nextLesson = windowsLessonsMap[nextId];
      // only advance if lesson is available
      if (nextLesson) {
        setLessonId(nextId);
      } else {
        // upcoming lesson - show pending but stay on current, or advance to show placeholder
        setLessonId(nextId);
      }
    }
  }, [lessonId]);

  const progressLesson = ((lesson.id - 1 + completed.size / lesson.tasks.length) / 8) * 100;

  return (
    <main className="h-screen overflow-hidden bg-zinc-950 p-8 flex flex-col">
      <div className="mx-auto max-w-7xl w-full flex-1 flex flex-col overflow-hidden min-h-0">
        <div className="mb-6 shrink-0 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">{config.name}</h1>
            <p className="mt-1.5 text-sm text-zinc-400 capitalize">{mode} Mode</p>
          </div>

          {isWindowsLearning && (
            <div className="relative overflow-hidden rounded-xl border border-amber-500/20 bg-white/[0.04] backdrop-blur-xl pl-4 pr-5 py-3 flex items-center gap-3 lg:max-w-[520px]">
              <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-amber-500/10 blur-2xl" />

              <div className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 border border-amber-500/20">
                <HiAcademicCap className="text-base text-amber-400" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold tracking-wide text-amber-400">
                    Lesson {lesson.id} · {lesson.title.replace(/^Lesson \d+ — /, "")}
                  </span>
                  {lessonCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-500/15 border border-green-500/20 px-2 py-0.5 text-[10px] font-medium text-green-400">
                      <HiSparkles className="text-[10px]" /> Done
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-zinc-400">
                      {lesson.id} / 8
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs leading-4 text-zinc-400 line-clamp-1">{lesson.goal}</p>
                {!lessonCompleted && (
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-amber-400 transition-all duration-500"
                      style={{ width: `${progressLesson}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-12 gap-8 flex-1 overflow-hidden min-h-0">
          <div className="col-span-8 h-full min-h-0 overflow-hidden">
            <Provider>
              <Component config={config} mode={mode} onCommand={isWindowsLearning ? handleCommand : undefined} />
            </Provider>
          </div>

          <div className="col-span-4 h-full min-h-0 overflow-hidden">
            {mode === "challenge" ? (
              <ChallengePanel config={config} />
            ) : mode === "learning" ? (
              <LearningPanel config={config} lesson={lesson} completed={completed} lessonCompleted={lessonCompleted} onNext={handleNext} />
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
