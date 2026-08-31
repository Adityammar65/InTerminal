export default function mkdir(fs, args) {
  if (args.length === 0) {
    return ["mkdir: missing operand"];
  }

  const output = [];

  for (const path of args) {
    if (fs.exists(path)) {
      output.push(
        `mkdir: cannot create directory '${path}': File exists`,
      );
      continue;
    }

    if (!fs.mkdir(path)) {
      output.push(
        `mkdir: cannot create directory '${path}': No such file or directory`,
      );
    }
  }

  return output;
}
