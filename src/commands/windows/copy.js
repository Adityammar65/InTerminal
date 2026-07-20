export default function copy(fs, args) {
  if (args.length < 2) {
    return [
      "The syntax of the command is incorrect.",
      "",
      "Usage: COPY <source> <destination>",
    ];
  }

  const [source, destination] = args;

  const item = fs.get(source);

  if (!item) {
    return [`File not found - ${source}`, "        0 file(s) copied."];
  }

  if (item.type === "directory") {
    return [`File not found - ${source}`, "        0 file(s) copied."];
  }

  if (!fs.copy(source, destination)) {
    return ["        0 file(s) copied."];
  }

  return ["        1 file(s) copied."];
}
