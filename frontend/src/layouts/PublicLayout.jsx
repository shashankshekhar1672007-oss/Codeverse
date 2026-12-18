import { useLayoutEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import { SpaceBackground } from "../components/SpaceBackground.jsx";
import { CodeverseBrand } from "../components/CodeverseBrand.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function PublicLayout() {
  const { isAuthenticated } = useAuth();
  const { hash, key } = useLocation();

  useLayoutEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [hash, key]);

  return (
    <div className="min-h-screen flex flex-col relative">
      <SpaceBackground density={160} />
      {isAuthenticated ? (
        <Navbar />
      ) : (
        <header className="fixed top-0 inset-x-0 z-40 bg-void/60 backdrop-blur-md border-b border-starlight/10">
          <nav className="max-w-[92rem] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4" aria-label="Main">
            <Link to="/" className="no-underline">
              <CodeverseBrand subtitle />
            </Link>
            <div className="flex items-center gap-3">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `font-heading text-sm no-underline px-3 py-1.5 rounded-md transition-colors ${
                    isActive ? "text-solar-light" : "text-starlight/80 hover:text-starlight"
                  }`
                }
              >
                Sign In
              </NavLink>
              <NavLink to="/register" className="btn-solar py-2 px-4 text-xs sm:text-sm">
                <span>Begin Odyssey</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </NavLink>
            </div>
          </nav>
        </header>
      )}
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
      <footer className="border-t border-starlight/10 bg-void/90 py-5 px-4 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-mist/80">
        Codeverse · Universe of Coding · 10 Star Sectors
      </footer>
    </div>
  );
}
