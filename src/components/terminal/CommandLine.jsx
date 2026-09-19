import { useRef, useEffect, memo, useCallback } from "react";

// CommandLine
function CommandLine({ value, onChange, onSubmit }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // handleKeyDown
  const handleKeyDown = useCallback((e) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  }, [onSubmit]);

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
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

export default memo(CommandLine);
