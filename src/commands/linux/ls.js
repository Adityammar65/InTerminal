export default function ls(fs, args) {
  const path = args[0] || fs.pwd();
  const entries = fs.list(path);

  if (!fs.exists(path)) {
    return [`ls: cannot access '${path}': No such file or directory`];
  }

  if (!fs.isDirectory(path)) {
    return [path.split("/").pop()];
  }

  return entries.map((item) => item.name);
}
