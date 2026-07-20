import React from "react";
import tokenize from "./tokenizer";

const styles = {
  command: "text-blue-400",
  unknown: "text-red-400",
  option: "text-yellow-300",
  path: "text-cyan-400",
  string: "text-green-400",
  hostname: "text-sky-400",
  ip: "text-violet-400",
  number: "text-violet-400",
  text: "text-white",
  space: "",
};

export default function syntaxHighlight(input = "") {
  const tokens = tokenize(input);

  return tokens.map((token, index) => (
    <span key={index} className={styles[token.type] ?? styles.text}>
      {token.value}
    </span>
  ));
}
