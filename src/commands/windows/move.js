export default function move(fs, args) {
  if (args.length < 2) {
    return [
      "The syntax of the command is incorrect.",
      "",
      "Usage: MOVE <source> <destination>",
    ];
  }

  const [source, destination] = args;

  if (!fs.move(source, destination)) {
    return ["The system cannot find the file specified."];
  }

  return ["        1 file(s) moved."];
}
