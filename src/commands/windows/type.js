export default function type(fs, args = []) {
  if (!args.length) {
    return [
      "The syntax of the command is incorrect.",
      "",
      "Usage: TYPE <file>",
    ];
  }

  const raw = args.join(" ").trim().replace(/^"|"$/g, "");
  const parts = raw.split(/[\\/]/).filter(Boolean);
  const fileName = parts.pop();
  const dirPath = parts.join("/");

  // save state if we need to traverse
  let originalPath = null;
  let originalCurrent = null;
  let switched = false;

  if (dirPath) {
    // handle drive letter absolute like C:/Users/...
    originalPath = [...fs.path];
    originalCurrent = fs.current;
    // try to change to dirPath (supports drive letter via VirtualFS fix)
    const ok = fs.changeDirectory(dirPath);
    if (!ok) {
      // restore
      fs.path = originalPath;
      fs.current = originalCurrent;
      return [`The system cannot find the path specified: ${raw}`];
    }
    switched = true;
  }

  const file = fs.get(fileName);

  if (switched) {
    // restore original directory
    fs.path = originalPath;
    fs.current = originalCurrent;
  }

  if (!file || file.type !== "file") {
    return [`The system cannot find the file specified: ${raw}`];
  }

  const content = file.content || "";
  if (!content) return [""];

  // split by lines, return each line
  return content.split("\n");
}
