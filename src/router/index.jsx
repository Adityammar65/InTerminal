import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";

import WindowsMode from "../pages/Windows/Mode";
import WindowsChallenge from "../pages/Windows/Challenge";
import WindowsSandbox from "../pages/Windows/Sandbox";

import LinuxMode from "../pages/Linux/Mode";
import LinuxChallenge from "../pages/Linux/Challenge";
import LinuxSandbox from "../pages/Linux/Sandbox";

import MacOSMode from "../pages/MacOS/Mode";
import MacOSChallenge from "../pages/MacOS/Challenge";
import MacOSSandbox from "../pages/MacOS/Sandbox";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Windows */}
        <Route path="/windows" element={<WindowsMode />} />
        <Route path="/windows/challenge" element={<WindowsChallenge />} />
        <Route path="/windows/sandbox" element={<WindowsSandbox />} />

        {/* Linux */}
        <Route path="/linux" element={<LinuxMode />} />
        <Route path="/linux/challenge" element={<LinuxChallenge />} />
        <Route path="/linux/sandbox" element={<LinuxSandbox />} />

        {/* macOS */}
        <Route path="/macos" element={<MacOSMode />} />
        <Route path="/macos/challenge" element={<MacOSChallenge />} />
        <Route path="/macos/sandbox" element={<MacOSSandbox />} />
      </Routes>
    </BrowserRouter>
  );
}
