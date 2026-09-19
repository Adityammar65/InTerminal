const macosFS = {
  name: "/",
  type: "directory",
  children: [
    {
      name: "Applications",
      type: "directory",
      children: [],
    },
    {
      name: "Library",
      type: "directory",
      children: [],
    },
    {
      name: "System",
      type: "directory",
      children: [],
    },
    {
      name: "Users",
      type: "directory",
      children: [
        {
          name: "InTerminal",
          type: "directory",
          children: [
            {
              name: "Desktop",
              type: "directory",
              children: [],
            },
            {
              name: "Documents",
              type: "directory",
              children: [],
            },
            {
              name: "Downloads",
              type: "directory",
              children: [],
            },
            {
              name: "Pictures",
              type: "directory",
              children: [],
            },
            {
              name: "Movies",
              type: "directory",
              children: [],
            },
            {
              name: "Music",
              type: "directory",
              children: [],
            },
            {
              name: ".zshrc",
              type: "file",
              content: "# zshrc",
            },
            {
              name: ".zprofile",
              type: "file",
              content: "# zprofile",
            },
            {
              name: "readme.txt",
              type: "file",
              content: "Welcome to InTerminal macOS!",
            },
          ],
        },
      ],
    },
    {
      name: "tmp",
      type: "directory",
      children: [],
    },
    {
      name: "usr",
      type: "directory",
      children: [
        {
          name: "bin",
          type: "directory",
          children: [],
        },
        {
          name: "local",
          type: "directory",
          children: [],
        },
      ],
    },
    {
      name: "var",
      type: "directory",
      children: [],
    },
  ],
};

export default macosFS;
