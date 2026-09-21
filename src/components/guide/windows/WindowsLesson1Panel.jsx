import { memo, useState, useRef, useEffect, useMemo } from "react";
import {
  HiBookOpen,
  HiCodeBracket,
  HiCommandLine,
  HiAcademicCap,
  HiCheckCircle,
  HiSparkles,
} from "react-icons/hi2";
import { windowsLesson1 } from "../../../data/lessons/windows";

function WindowsLesson1Panel({ config, lesson: lessonProp, completed = new Set(), totalLessons = 8, lessonCompleted = false, onNext }) {
  const [copied, setCopied] = useState(null);
  const lesson = lessonProp || windowsLesson1;
  const scrollRef = useRef(null);
  const [activeId, setActiveId] = useState(lesson.topics[0]?.id || "");

  const navItems = useMemo(() => {
    const topics = lesson.topics.map((t) => ({ id: t.id, label: t.title }));
    return [...topics, { id: "tasks", label: "Tasks" }, { id: "extra", label: "Extra" }];
  }, [lesson]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // reset active when lesson changes
  useEffect(() => {
    setActiveId(lesson.topics[0]?.id || "");
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [lesson.id, lesson.topics]);

  // scrollspy with IntersectionObserver on scroll container
  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const ids = navItems.map((i) => i.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        root,
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navItems]);

  const handleCopy = async (cmd) => {
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = cmd;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(cmd);
    setTimeout(() => setCopied(null), 1500);
  };

  const taskDone = (id) => completed.has(id);
  const completedCount = completed.size;
  const totalTasks = lesson.tasks.length;
  const progressTask = totalTasks ? (completedCount / totalTasks) * 100 : 0;

  return (
    <aside className="h-full flex flex-col rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 overflow-hidden">
      <div className="shrink-0">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
            <HiAcademicCap className="text-2xl text-amber-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Learning Mode</h2>
            <p className="text-sm text-zinc-400">{config?.name || "Windows Command Prompt"}</p>
          </div>
        </div>

        {/* Task progress */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-zinc-400">Tasks</span>
            <span className="text-zinc-300">
              {completedCount} / {totalTasks}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-green-400 transition-all duration-500" style={{ width: `${progressTask}%` }} />
          </div>
        </div>

      </div>

      <div ref={scrollRef} className="mt-6 flex-1 overflow-y-auto pr-2 space-y-6 [scrollbar-width:thin] scroll-smooth scroll-pt-4">
        {/* ScrollSpy */}
        <nav
          role="navigation"
          aria-label="Lesson sections"
          className="sticky top-0 z-10 -mx-2 -mt-2 px-2 py-3 bg-zinc-900/70 backdrop-blur-xl border-b border-white/10 flex gap-2 overflow-x-auto scrollbar-none"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              aria-current={activeId === item.id ? "true" : undefined}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                activeId === item.id
                  ? "bg-amber-500 text-black"
                  : "bg-white/10 text-zinc-400 hover:bg-white/15 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Topics - generic render supports Lesson 1 and Lesson 2 */}
        {lesson.topics.map((topic) => (
          <div key={topic.id} id={topic.id} className="scroll-mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
            <div className="mb-3 flex items-center gap-2 text-amber-400">
              {topic.id.includes("syntax") || topic.id.includes("absolute") || topic.id.includes("relative") ? (
                <HiCodeBracket />
              ) : topic.id.includes("current") || topic.id.includes("parent") || topic.id.includes("changing") ? (
                <HiCommandLine />
              ) : (
                <HiBookOpen />
              )}
              <span className="font-medium">{topic.title}</span>
            </div>
            <p className="text-sm leading-7 text-zinc-400">{topic.description}</p>

            {topic.details && (
              <ul className="mt-3 list-disc list-inside space-y-1 text-sm text-zinc-400">
                {topic.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            )}

            {topic.syntax && (
              <code className="mt-3 block rounded-lg bg-black/40 px-3 py-2 font-terminal text-sm text-amber-300">
                {topic.syntax}
              </code>
            )}

            {topic.note && <p className="mt-2 text-sm text-zinc-400">{topic.note}</p>}

            {topic.breakdown && (
              <ul className="mt-3 space-y-1 text-sm text-zinc-400">
                {topic.breakdown.map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>
            )}

            {topic.examples && (
              <div className="mt-3 space-y-2">
                {topic.examples.map((ex) => {
                  const cmd = typeof ex === "string" ? ex : ex.cmd;
                  const desc = typeof ex === "string" ? null : ex.desc;
                  return (
                    <div key={cmd} className="flex items-center justify-between rounded-lg bg-black/40 px-3 py-2">
                      <div>
                        <code className="font-terminal text-sm text-amber-300">{cmd}</code>
                        {desc && <p className="text-xs text-zinc-500">{desc}</p>}
                      </div>
                      <button
                        onClick={() => handleCopy(cmd)}
                        className="ml-2 shrink-0 rounded-md bg-white/10 px-2 py-1 text-xs text-zinc-300 hover:bg-amber-500/20 hover:text-amber-300 transition"
                      >
                        {copied === cmd ? "Copied!" : "Copy"}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {topic.commands && (
              <div className="mt-3 space-y-3">
                {topic.commands.map((c) => (
                  <div key={c.name} className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <div className="flex items-center justify-between">
                      <code className="font-terminal text-sm text-amber-300">{c.syntax}</code>
                      <button
                        onClick={() => handleCopy(c.syntax)}
                        className="rounded-md bg-white/10 px-2 py-1 text-xs text-zinc-300 hover:bg-amber-500/20"
                      >
                        {copied === c.syntax ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">{c.desc}</p>
                    <p className="mt-1 font-terminal text-xs text-zinc-500">→ {c.expected}</p>
                  </div>
                ))}
              </div>
            )}

            {topic.id === "what-is-cmd" && (
              <div className="mt-3 rounded-lg bg-black/40 px-3 py-2 font-terminal text-sm text-amber-300">
                C:\Users\InTerminal&gt; <span className="animate-pulse">█</span>
              </div>
            )}
          </div>
        ))}

        {/* Interactive tasks checklist */}
        <div id="tasks" className="scroll-mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
          <div className="mb-3 flex items-center gap-2 text-amber-400">
            <HiCheckCircle />
            <span className="font-medium">Try it — any order</span>
          </div>
          <p className="text-xs text-zinc-500 mb-3">Run each command separately in the terminal. Progress is tracked live; refresh resets.</p>
          <div className="space-y-2">
            {lesson.tasks.map((t) => {
              const done = taskDone(t.id);
              return (
                <div
                  key={t.id}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition ${
                    done ? "border-green-500/30 bg-green-500/10" : "border-white/10 bg-black/20"
                  }`}
                >
                  <HiCheckCircle className={`text-lg shrink-0 ${done ? "text-green-400" : "text-zinc-600"}`} />
                  <code className={`font-terminal text-sm ${done ? "text-green-300" : "text-zinc-300"}`}>{t.label}</code>
                </div>
              );
            })}
          </div>
        </div>

        {/* Try It extra */}
        <div id="extra" className="scroll-mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
          <h3 className="mb-2 text-sm font-medium text-white">Extra to try (with -h)</h3>
          <div className="grid grid-cols-2 gap-2">
            {lesson.tryIt.slice(4).map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCopy(cmd)}
                className="rounded-lg bg-black/40 px-3 py-2 font-terminal text-xs text-amber-300 hover:bg-amber-500/10 text-left"
              >
                {copied === cmd ? "Copied!" : cmd}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-zinc-500">Use -h everywhere (e.g. whoami -h).</p>
        </div>

        {/* Completion */}
        <div id="completion" className="scroll-mt-4">
          {lessonCompleted ? (
            <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-6 text-center">
            <HiSparkles className="mx-auto text-3xl text-green-400" />
            <h3 className="mt-2 text-lg font-semibold text-white">Congratulations!</h3>
            <p className="mt-1 text-sm leading-6 text-zinc-300">You completed {lesson.title}. All {totalTasks} tasks done!</p>
            <button
              onClick={onNext}
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400 transition"
            >
              {lesson.id < totalLessons ? `Proceed to Lesson ${lesson.id + 1} →` : "All lessons done!"}
            </button>
            <p className="mt-2 text-xs text-zinc-500">
              {lesson.id < totalLessons ? `Lesson ${lesson.id + 1} is next — navigation and more.` : "You finished all lessons."}
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
            <h3 className="text-sm font-semibold text-amber-400">Tip</h3>
            <p className="mt-1 text-sm leading-7 text-zinc-300">
              Progress resets on refresh — you’ll get an alert before losing it. Keep going until all {totalTasks} tasks are green!
            </p>
          </div>
        )}
        </div>
      </div>
    </aside>
  );
}

export default memo(WindowsLesson1Panel);
