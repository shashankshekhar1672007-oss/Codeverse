import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import { SpaceBackground } from "../components/SpaceBackground.jsx";
import { EquippedBackdropLayer } from "../components/EquippedBackdropLayer.jsx";
import { Footer } from "../components/Footer.jsx";

export default function MainLayout() {
  const { pathname } = useLocation();
  const isFullBleed = pathname === "/map" || pathname.startsWith("/missions/");

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      <SpaceBackground />
      <EquippedBackdropLayer
        imageClassName="opacity-20"
        overlayStyle="radial-gradient(circle at 50% 25%, rgba(5,7,13,0.45) 0%, rgba(5,7,13,0.92) 85%)"
      />
      <Navbar />
      <main
        className={
          isFullBleed
            ? "flex-1 w-full"
            : "flex-1 w-full max-w-[92rem] mx-auto px-4 sm:px-6 py-6 sm:py-8"
        }
      >
        <Outlet />
      </main>
      <Footer compact={isFullBleed} />
    </div>
  );
}
