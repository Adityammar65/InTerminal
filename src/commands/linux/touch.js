export default function touch(fs, args) {
  if (args.length === 0) {
    return ["touch: missing file operand"];
  }

  const output = [];

  for (const path of args) {
    const existing = fs.get(path);

    if (existing) {
      existing.modifiedAt = new Date();
      existing.accessedAt = new Date();
      continue;
    }

    if (!fs.createFile(path)) {
      output.push(
        `touch: cannot touch '${path}': No such file or directory`,
      );
    }
  }

  return output;
}
