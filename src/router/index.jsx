import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("../pages/Home"));

const WindowsMode = lazy(() => import("../pages/Windows/Mode"));
const WindowsChallenge = lazy(() => import("../pages/Windows/Challenge"));
const WindowsSandbox = lazy(() => import("../pages/Windows/Sandbox"));

const LinuxMode = lazy(() => import("../pages/Linux/Mode"));
const LinuxChallenge = lazy(() => import("../pages/Linux/Challenge"));
const LinuxSandbox = lazy(() => import("../pages/Linux/Sandbox"));

const MacOSMode = lazy(() => import("../pages/MacOS/Mode"));
const MacOSChallenge = lazy(() => import("../pages/MacOS/Challenge"));
const MacOSSandbox = lazy(() => import("../pages/MacOS/Sandbox"));

// Router
export default function Router() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen bg-zinc-950" />}>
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
      </Suspense>
    </BrowserRouter>
  );
}
