export default function echo(fs, args = []) {
  if (args.length === 0) {
    return ["ECHO is on."];
  }

  const text = args.join(" ");

  if (text === ".") {
    return [""];
  }

  return [text];
}
