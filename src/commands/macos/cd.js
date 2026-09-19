/* eslint-disable no-unused-vars */
// cd
import { parseOptions } from "../../systems/macos/utils/optionParser";

let prevPath = null;

export default function cd(fs, args) {
  const valid = new Set(["-P", "-L"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`bash: cd: ${invalid}: invalid option`, "cd: usage: cd [-L|-P] [dir]"];
  }

  let path = paths[0] || "~";

  if (path === "-") {
    if (!prevPath) {
      return ["bash: cd: OLDPWD not set"];
    }
    path = prevPath;
  }

  const currentBefore = fs.pwd();
  const result = fs.changeDirectory(path);

  if (!result.success) {
    if (result.reason === "notfound") {
      return [`bash: cd: ${path}: No such file or directory`];
    }

    if (result.reason === "notdirectory") {
      return [`bash: cd: ${path}: Not a directory`];
    }
  } else {
    prevPath = currentBefore;
    // -L/-P no difference in virtual FS, but keep for completeness
  }

  return [];
}
