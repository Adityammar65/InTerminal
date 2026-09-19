// echo
import { parseOptions } from "../../systems/linux/utils/optionParser";

export default function echo(fs, args) {
  const valid = new Set(["-n", "-e", "-E"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`bash: echo: invalid option -- '${invalid.replace("-", "")}'`];
  }

  const noNewline = options.has("-n");
  const enableEscape = options.has("-e");
  const disableEscape = options.has("-E");

  let text = paths.join(" ");

  if (enableEscape && !disableEscape) {
    text = text
      .replace(/\\n/g, "\n")
      .replace(/\\t/g, "\t")
      .replace(/\\r/g, "\r")
      .replace(/\\\\/g, "\\");
  }

  if (noNewline) {
    return [text];
  }

  return [text];
}
