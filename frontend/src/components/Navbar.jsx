import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  SparklesIcon,
  HistoryIcon,
  LayoutDashboardIcon,
} from "lucide-react";
import { UserButton, useUser } from "@clerk/clerk-react";

const Navbar = () => {
  const { isLoaded, isSignedIn, user } = useUser();
  const location = useLocation();

  if (!isLoaded) {
    return (
      <header className="sticky top-4 z-40 mx-auto flex w-[calc(100%-2rem)] max-w-6xl items-center justify-between rounded-full border border-white/40 bg-white/70 px-6 py-3 shadow-lg backdrop-blur-2xl">
        <Link to="/dashboard" className="text-xl font-medium">
          MeetNow<span className="text-primary">.</span>
        </Link>
      </header>
    );
  }

  const userName =
    user?.fullName ||
    user?.firstName ||
    user?.lastName ||
    user?.primaryEmailAddress?.emailAddress?.split("@")[0] ||
    "User";

  const navLinkClass = (path) =>
    `flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 lg:px-4 py-2 text-sm font-medium transition-all duration-200 ${
      location.pathname === path
        ? "bg-primary text-white shadow-md shadow-primary/30"
        : "text-slate-700 hover:bg-white/50 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-4 z-40 mx-auto flex w-[calc(100%-1rem)] max-w-6xl flex-nowrap items-center justify-between gap-2 rounded-full border border-white/40 bg-white/70 px-3 py-3 shadow-lg shadow-black/5 backdrop-blur-2xl sm:w-[calc(100%-2rem)] sm:gap-4 sm:px-6">
      {/* Brand and navigation */}
      <div className="flex min-w-0 shrink items-center gap-3 lg:gap-8">
        <Link
          to="/dashboard"
          className="flex shrink-0 items-center gap-2"
        >
          <img
            src="/logo.svg"
            alt="MeetNow logo"
            className="size-6"
          />
          <span className="flex items-center whitespace-nowrap text-xl font-medium tracking-tight text-slate-900 sm:text-2xl">
            MeetNow<span className="text-primary">.</span>
          </span>
        </Link>

        {isSignedIn && (
          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              to="/dashboard"
              className={navLinkClass("/dashboard")}
            >
              <LayoutDashboardIcon className="size-4" />
              Dashboard
            </Link>

            <Link
              to="/session"
              className={navLinkClass("/session")}
            >
              <HistoryIcon className="size-4" />
              Session
            </Link>

            <Link
              to="/pricing"
              className={navLinkClass("/pricing")}
            >
              <SparklesIcon className="size-4" />
              Pricing
            </Link>
          </nav>
        )}
      </div>

      {/* User section */}
      {isSignedIn ? (
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            to="/session"
            className="flex shrink-0 items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 lg:hidden"
          >
            <HistoryIcon className="size-4" />
            <span className="hidden sm:inline">Session</span>
          </Link>

          <span className="hidden whitespace-nowrap rounded-full border border-slate-200/70 bg-white/70 px-3 py-2 text-sm text-slate-700 shadow-sm sm:inline-flex sm:items-center sm:gap-1">
            Welcome,
            <span className="max-w-32 truncate font-semibold text-slate-900">
              {userName}!
            </span>
          </span>

          <div className="flex shrink-0 items-center justify-center">
            <UserButton />
          </div>
        </div>
      ) : (
        <Link
          to="/login"
          className="shrink-0 whitespace-nowrap rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Sign in
        </Link>
      )}
    </header>
  );
};

export default Navbar;