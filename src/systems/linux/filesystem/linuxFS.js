const linuxFS = {
  name: "/",
  type: "directory",
  children: [
    {
      name: "bin",
      type: "directory",
      children: [],
    },
    {
      name: "etc",
      type: "directory",
      children: [
        {
          name: "hostname",
          type: "file",
          content: "inTerminal",
        },
      ],
    },
    {
      name: "home",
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
              name: ".bashrc",
              type: "file",
              content: "# bashrc",
            },
            {
              name: ".profile",
              type: "file",
              content: "# profile",
            },
            {
              name: "readme.txt",
              type: "file",
              content: "Welcome to InTerminal!",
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
          name: "share",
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

export default linuxFS;
