const now = new Date();

function metadata(type, size = 0) {
  return {
    type,
    size,
    owner: "SYSTEM",
    attributes: {
      archive: type === "file",
      directory: type === "directory",
      hidden: false,
      system: false,
      readonly: false,
    },
    createdAt: now,
    modifiedAt: now,
    accessedAt: now,
    streams: [],
  };
}

function dir(children = {}, options = {}) {
  return {
    ...metadata("directory"),
    ...options,
    children,
  };
}

function file(size = 0, options = {}) {
  return {
    ...metadata("file", size),
    ...options,
  };
}

const windowsFS = {
  name: "C:",
  ...dir({
    Users: dir({
      Public: dir({}),

      Default: dir({}),

        InTerminal: dir({
        Desktop: dir({}),

        Documents: dir({
          "secret.txt": {
            ...file("Some files may contain information that is not directly related to the current lesson.".length, {
              content: "Some files may contain information that is not directly related to the current lesson.",
            }),
            attributes: {
              archive: true,
              directory: false,
              hidden: true,
              system: false,
              readonly: false,
            },
          },
        }),

        Downloads: dir({}),

        Pictures: dir({}),

        Music: dir({}),

        Videos: dir({}),

        Contacts: dir({}),

        Favorites: dir({}),

        Links: dir({}),

        Searches: dir({}),

        "Saved Games": dir({}),

        AppData: dir({
          Local: dir({}),

          LocalLow: dir({}),

          Roaming: dir({}),
        }),

        "readme.txt": file(312),
      }),
    }),

    Windows: dir({
      Temp: dir({}),
      Fonts: dir({}),
      System32: dir({}),
      SysWOW64: dir({}),
    }),

    ProgramData: dir({}),

    "Program Files": dir({}),

    "Program Files (x86)": dir({}),

    PerfLogs: dir({}),

    Recovery: dir({}),
  }),
};

export default windowsFS;
