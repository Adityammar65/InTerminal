/* eslint-disable no-unused-vars */
// pwd
import { parseOptions } from "../../systems/macos/utils/optionParser";

export default function pwd(fs, args) {
  const valid = new Set(["-L", "-P"]);
  const { options, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`pwd: invalid option -- '${invalid.replace("-", "")}'`];
  }

  // -L logical, -P physical (no symlink in virtual FS, same)
  return [fs.pwd()];
}
