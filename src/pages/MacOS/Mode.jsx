import { Link } from "react-router-dom";
import { FaFlagCheckered } from "react-icons/fa";
import { HiCommandLine, HiAcademicCap, HiArrowLeft } from "react-icons/hi2";

export default function Mode() {
  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8"
        >
          <HiArrowLeft />
          Back
        </Link>

        <h1 className="text-5xl font-bold text-white">macOS Terminal</h1>

        <p className="mt-3 text-zinc-400">
          Choose how you want to learn macOS Terminal.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <Link
            to="/macos/challenge"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 hover:border-green-500 transition"
          >
            <FaFlagCheckered className="text-5xl text-green-400 mb-6" />
            <h2 className="text-2xl text-white font-semibold">
              Challenge Mode
            </h2>
            <p className="mt-4 text-zinc-400">
              Learn step by step through interactive missions.
            </p>
          </Link>

          <Link
            to="/macos/learning"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 hover:border-amber-500 transition"
          >
            <HiAcademicCap className="text-5xl text-amber-400 mb-6" />
            <h2 className="text-2xl text-white font-semibold">Learning Mode</h2>
            <p className="mt-4 text-zinc-400">
              Explore concepts with guided explanations and examples.
            </p>
          </Link>

          <Link
            to="/macos/sandbox"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 hover:border-sky-500 transition"
          >
            <HiCommandLine className="text-5xl text-sky-400 mb-6" />
            <h2 className="text-2xl text-white font-semibold">Sandbox Mode</h2>
            <p className="mt-4 text-zinc-400">
              Practice commands freely without objectives.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
