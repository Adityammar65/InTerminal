export default function mkdir(fs, args) {
  if (!args.length) {
    return [
      "The syntax of the command is incorrect.",
      "",
      "Usage: MKDIR <directory>",
    ];
  }

  if (!fs.mkdir(args[0])) {
    return [`A subdirectory or file ${args[0]} already exists.`];
  }

  return [];
}
