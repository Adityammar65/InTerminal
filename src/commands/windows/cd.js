export default function cd(fs, args) {
  if (args.length === 0) {
    fs.changeDirectory("");
    return [];
  }

  const path = args.join(" ");

  if (!fs.changeDirectory(path)) {
    return [`The system cannot find the path specified: ${path}`];
  }

  return [];
}
