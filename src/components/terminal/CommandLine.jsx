import { useRef, useEffect } from "react";

export default function CommandLine({ value, onChange, onSubmit }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          onSubmit();
        }
      }}
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      className="
        flex-1
        bg-transparent
        outline-none
        text-white
        caret-transparent
      "
    />
  );
}
