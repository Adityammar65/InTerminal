import { memo } from "react";
import Hero from "../components/Hero";
import TerminalCard from "../components/TerminalCard";
import { terminals } from "../data/terminals";

// Home
function Home() {
  return (
    <main
      className="
      min-h-screen
      text-white

      bg-[#09090B]

      bg-[radial-gradient(circle_at_top,rgba(34,197,94,.10),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,.08),transparent_35%)]

      relative
      overflow-hidden
      "
    >
      {/* Grid Background */}
      <div
        className="
        absolute
        inset-0
        opacity-20
        [background-image:linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)]
        [background-size:40px_40px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-8 py-20">
        <Hero />

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {terminals.map((terminal) => (
            <TerminalCard key={terminal.id} {...terminal} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default memo(Home);
