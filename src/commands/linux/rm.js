export default function rm(fs, args) {
  if (args.length === 0) {
    return ["rm: missing operand"];
  }

  const output = [];

  for (const path of args) {
    const item = fs.get(path);

    if (!item) {
      output.push(
        `rm: cannot remove '${path}': No such file or directory`,
      );
      continue;
    }

    if (item.type === "directory") {
      output.push(
        `rm: cannot remove '${path}': Is a directory`,
      );
      continue;
    }

    fs.delete(path);
  }

  return output;
}
