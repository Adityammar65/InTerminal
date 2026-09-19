import { useMemo } from "react";

import LinuxVirtualFS from "../engine/LinuxVirtualFS";
import linuxFS from "../data/filesystem/linux";

// useVirtualFS
export default function useVirtualFS(os = "linux") {
  const fs = useMemo(() => {
    switch (os) {
      case "linux":
        return new LinuxVirtualFS(linuxFS);

      default:
        return null;
    }
  }, [os]);

  return fs;
}
