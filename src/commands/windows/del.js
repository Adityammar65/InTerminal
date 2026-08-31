export default function del(fs, args) {
  if (args.length < 1) {
    return [
      "The syntax of the command is incorrect.",
      "",
      "Usage: DEL <filename>",
    ];
  }
  const item = fs.get(args[0]);

  if (!item) {
    return [`Could Not Find ${args[0]}`];
  }

  if (item.type === "directory") {
    return ["Access is denied."];
  }
  return [];
}
