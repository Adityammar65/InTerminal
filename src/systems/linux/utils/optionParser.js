// parseOptions
export function parseOptions(args, validSet) {
  const options = new Set();
  const paths = [];
  let invalid = null;

  for (const arg of args) {
    if (arg.startsWith("-") && arg.length > 1 && !arg.startsWith("--")) {
      const flags = arg.slice(1).split("");
      for (const f of flags) {
        const flag = `-${f}`;
        if (validSet && !validSet.has(flag)) {
          invalid = arg;
          break;
        }
        options.add(flag);
      }
      if (invalid) break;
    } else if (arg.startsWith("-")) {
      if (validSet && !validSet.has(arg)) {
        invalid = arg;
        break;
      }
      options.add(arg);
    } else {
      paths.push(arg);
    }
  }

  return { options, paths, invalid };
}

// hasOption
export function hasOption(options, flag) {
  return options.has(flag);
}
