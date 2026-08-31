export default function cd(fs, args) {
  const path = args[0] || "~";
  const result = fs.changeDirectory(path);

  if (!result.success) {
    if (result.reason === "notfound") {
      return [`bash: cd: ${path}: No such file or directory`];
    }

    if (result.reason === "notdirectory") {
      return [`bash: cd: ${path}: Not a directory`];
    }
  }

  return [];
}
