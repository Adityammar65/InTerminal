export default function cat(fs, args) {
  if (args.length === 0) {
    return ["cat: missing operand"];
  }

  const output = [];

  for (const path of args) {
    const item = fs.get(path);

    if (!item) {
      output.push(
        `cat: ${path}: No such file or directory`,
      );
      continue;
    }

    if (item.type === "directory") {
      output.push(
        `cat: ${path}: Is a directory`,
      );
      continue;
    }

    output.push(fs.readFile(path));
  }

  return output;
}
