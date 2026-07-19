export default function cd(fs, args = []) {
  if (args.length === 0) {
    fs.changeDirectory("/Users/InTerminal");
    return [];
  }

  const path = args.join(" ");

  const success = fs.changeDirectory(path);

  if (!success) {
    return [`The system cannot find the path specified: ${path}`];
  }

  return [];
}
