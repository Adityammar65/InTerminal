export default function mkdir(fs, args) {
  if (args.length === 0) {
    return ["The syntax of the command is incorrect."];
  }

  const name = args.join(" ");

  if (!fs.mkdir(name)) {
    return [`A subdirectory or file ${name} already exists.`];
  }

  return [];
}
