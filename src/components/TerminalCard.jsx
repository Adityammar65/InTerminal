import { memo } from "react";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";

// TerminalCard
function TerminalCard({
  id,
  icon: Icon,
  name,
  description,
  prompt,
  color,
}) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border border-white/10
        bg-white/5
        p-7
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-green-500/40
        hover:shadow-[0_0_35px_rgba(34,197,94,.18)]
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          -right-16
          -top-16
          h-40
          w-40
          rounded-full
          bg-green-500/10
          blur-3xl
          transition
          duration-500
          group-hover:bg-green-500/20
        "
      />

      {/* Icon */}
      <div
        className="
          mb-6
          inline-flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-md
        "
      >
        <Icon
          className={`text-3xl ${color} transition duration-300 group-hover:scale-110`}
        />
      </div>

      {/* Title */}
      <h2 className="text-2xl font-semibold text-white">{name}</h2>

      {/* Description */}
      <p className="mt-3 text-sm leading-7 text-zinc-400">{description}</p>

      {/* Terminal Preview */}
      <div
        className="
          mt-8
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-black/40
          backdrop-blur-xl
        "
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
        </div>

        <div className="p-4">
          <code className="font-terminal text-sm text-green-400">
            {prompt}
            <span className="animate-pulse">█</span>
          </code>
        </div>
      </div>

      {/* Button */}
      <Link
        to={`/${id}`}
        className="
          mt-8
          inline-flex
          items-center
          gap-2
          rounded-xl
          border
          border-white/10
          bg-white/5
          px-5
          py-3
          text-sm
          font-medium
          text-white
          transition-all
          hover:border-green-500/40
          hover:bg-green-500/10
          hover:text-green-400
        "
      >
        Start Learning
        <HiArrowRight className="transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

export default memo(TerminalCard);
