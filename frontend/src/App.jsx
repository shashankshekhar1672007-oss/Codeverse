import { lazy, Suspense, useEffect } from "react";
import { Navigate, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import PublicLayout from "./layouts/PublicLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Landing from "./pages/Landing.jsx";
import { initSoundEngine } from "./utils/soundFx.js";

const Login = lazy(() => import("./pages/Login.jsx"));
const Register = lazy(() => import("./pages/Register.jsx"));
const WorldMap = lazy(() => import("./pages/WorldMap.jsx"));
const IslandDetails = lazy(() => import("./pages/IslandDetails.jsx"));
const Mission = lazy(() => import("./pages/Mission.jsx"));
const AvatarCustomizer = lazy(() => import("./pages/AvatarCustomizer.jsx"));
const Shop = lazy(() => import("./pages/Shop.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const Achievements = lazy(() => import("./pages/Achievements.jsx"));
const Puzzles = lazy(() => import("./pages/Puzzles.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="hud-panel px-6 py-4 flex items-center gap-3 font-mono text-xs text-ion">
        <span className="w-2.5 h-2.5 rounded-full bg-ion animate-ping" aria-hidden="true" />
        <span>Loading sector...</span>
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => initSoundEngine(), []);

  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Landing />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        <Route element={<MainLayout />}>
          {/* Game routes require login. Server still enforces unlock state. */}
          <Route element={<ProtectedRoute />}>
            <Route path="dashboard" element={<Navigate to="/profile" replace />} />
            <Route path="map" element={<WorldMap />} />
            <Route path="islands/:islandId" element={<IslandDetails />} />
            <Route path="missions/:missionId" element={<Mission />} />
            <Route path="avatar" element={<AvatarCustomizer />} />
            <Route path="shop" element={<Shop />} />
            <Route path="profile" element={<Profile />} />
            <Route path="puzzles" element={<Puzzles />} />
            <Route path="puzzles/:id" element={<Puzzles />} />
            <Route path="achievements" element={<Achievements />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
