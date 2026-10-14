import React from "react";
import { dummyUser } from "../assets/asset";
import { Link, useLocation } from "react-router-dom";
import { SparklesIcon, HistoryIcon, LayoutDashboardIcon } from "lucide-react";

const Navbar = () => {
  const { isSignedIn, user } = { user: dummyUser, isSignedIn: true }; // Mocked user data for demonstration
  const location = useLocation();
  const userName =
    user?.fullName ||
    user?.firstName ||
    user?.lastName ||
    user?.primaryEmailAddress?.emailAddress?.split("@")[0] ||
    "User";

  const navLinkClass = (path) =>
    `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
      location.pathname === path
        ? "bg-primary text-white shadow-md shadow-primary/30"
        : "text-slate-700 hover:bg-white/50 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-4 z-40 mx-auto flex w-[calc(100%-2rem)] max-w-6xl items-center justify-between rounded-full border border-white/40 bg-white/20 px-6 py-3 shadow-lg shadow-black/5 backdrop-blur-2xl">
      {/* brand logo and navigation links  */}
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="flex items-center gap-2">
          <img src="/logo.svg" alt="MeetNow logo" className="size-6" />
          <span className="flex items-center text-2xl font-medium tracking-tight text-slate-900">
            MeetNow<span className="text-primary">.</span>
          </span>
        </Link>

        {isSignedIn && (
          <nav className="hidden items-center gap-2 md:flex">
            <Link to="/dashboard" className={navLinkClass("/dashboard")}>
              <LayoutDashboardIcon className="size-4" /> Dashboard
            </Link>

            <Link to="/session" className={navLinkClass("/session")}>
              <HistoryIcon className="size-4" /> Session
            </Link>

            <Link to="/pricing" className={navLinkClass("/pricing")}>
              <SparklesIcon className="size-4" /> Pricing
            </Link>
          </nav>
        )}
      </div>

      {/* right side the / user button and the / user profile dropdown */}
    </header>
  );
};

export default Navbar;