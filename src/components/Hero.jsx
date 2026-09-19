import { useEffect, useState, memo } from "react";

const text = "> InTerminal";

// Hero
function Hero() {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    const typing = setInterval(() => {
      setDisplayed(text.slice(0, index + 1));
      index++;
      if (index === text.length) {
        clearInterval(typing);
      }
    }, 100);
    return () => clearInterval(typing);
  }, []);

  return (
    <section className="text-center max-w-4xl mx-auto mb-20">
      <h1 className="text-6xl font-bold font-terminal">
        <span className="text-green-500">{displayed}</span>
        <span className="cursor text-green-500">_</span>
      </h1>

      <p className="mt-8 text-zinc-400 text-xl leading-9">
        Learn terminal commands by practicing in a safe and interactive
        environment. Explore Windows Command Prompt, Linux Bash, and macOS
        Terminal through guided simulations, real-time explanations, and hands
        on exercises all without affecting your actual operating system.
      </p>
    </section>
  );
}

export default memo(Hero);
