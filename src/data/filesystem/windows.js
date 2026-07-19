const windowsFS = {
  name: "C:",
  type: "directory",

  children: {
    Users: {
      type: "directory",

      children: {
        InTerminal: {
          type: "directory",

          children: {
            Desktop: {
              type: "directory",
              children: {},
            },

            Documents: {
              type: "directory",
              children: {},
            },

            Downloads: {
              type: "directory",
              children: {},
            },

            Pictures: {
              type: "directory",
              children: {},
            },

            Music: {
              type: "directory",
              children: {},
            },

            Videos: {
              type: "directory",
              children: {},
            },

            "readme.txt": {
              type: "file",
              size: 312,
            },
          },
        },
      },
    },

    Windows: {
      type: "directory",
      children: {},
    },

    ProgramFiles: {
      type: "directory",
      children: {},
    },
  },
};

export default windowsFS;
