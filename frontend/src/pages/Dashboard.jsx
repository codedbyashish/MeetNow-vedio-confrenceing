import React, { useEffect, useState } from "react";
import { Keyboard, PlusIcon, ShieldIcon, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuth, useUser } from "@clerk/clerk-react";
import api from "../config/api.js";

function Dashboard() {
  const { user } = useUser();
  const { isLoaded, isSignedIn, getToken } = useAuth();

  const userName =
    user?.fullName || user?.firstName || user?.username || "User";
  const userEmail = user?.primaryEmailAddress?.emailAddress || "";

  const navigate = useNavigate();

  const [isCreating, setIsCreating] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [joinId, setJoinId] = useState("");
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;

    let cancelled = false;

    const fetchStats = async () => {
      try {
        const token = await getToken();
        const { data } = await api.get("/api/meetings/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!cancelled) setStats(data);
      } catch (error) {
        if (!cancelled) {
          toast.error(error.response?.data?.error || error.message, {
            id: "stats-error",
          });
        }
      }
    };

    fetchStats();

    return () => {
      cancelled = true;
      setStats(null);
    };
  }, [isLoaded, isSignedIn, getToken]);

  const handleCreateMeeting = async () => {
    if (!isLoaded || !isSignedIn || isCreating) return;

    setIsCreating(true);

    try {
      const token = await getToken();
      const { data } = await api.post(
        "/api/meetings",
        { title: `${userName}'s Meeting` },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Meeting created!");
      navigate(`/meeting/${data.meeting.meetingId}`);
    } catch (error) {
      toast.error(error.response?.data?.error || error.message);
    } finally {
      setIsCreating(false);
    }
  };

  const handleJoinMeeting = async (e) => {
    e.preventDefault();

    if (!isLoaded || !isSignedIn || isJoining) return;

    const cleanId = joinId.trim();

    if (!cleanId) {
      toast.error("Please enter a valid Meeting ID");
      return;
    }

    setIsJoining(true);

    try {
      const token = await getToken();
      const encodedId = encodeURIComponent(cleanId);

      await api.get(`/api/meetings/${encodedId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      navigate(`/meeting/${encodedId}`);
    } catch (error) {
      toast.error(
        error.response?.data?.error ||
          (error.response?.status === 404
            ? "Meeting not found. Check the ID and try again."
            : "Unable to join meeting. Please try again.")
      );
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <div className='flex min-h-screen w-full flex-col items-center justify-center bg-[url("/dashboard_bg.png")] bg-cover bg-center bg-no-repeat px-4 py-8 font-sans text-slate-800 md:px-8 lg:px-16'>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left column */}
        <div className="flex flex-col space-y-8 lg:col-span-7">
          <div className="space-y-5">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur">
              <ShieldIcon size={16} className="text-indigo-600" />
              End-to-End Encrypted Conversations
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
              Secure and Private Communication Platform
              <span className="mt-2 block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                Built for Privacy-Conscious Teams
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              Host high-quality video meetings with crystal-clear audio,
              seamless screen sharing, and ultra-low latency. Connect instantly
              and collaborate with confidence.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              {/* Create meeting button */}
              <button
                type="button"
                onClick={handleCreateMeeting}
                disabled={isCreating || !isLoaded || !isSignedIn}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_8px_24px_rgba(37,99,235,0.4)] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isCreating ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <PlusIcon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
                )}
                <span>{isCreating ? "Creating..." : "New Meeting"}</span>
              </button>

              {/* Join meeting form */}
              <form
                onSubmit={handleJoinMeeting}
                className="flex w-full max-w-sm items-center gap-3"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm transition-all duration-300 focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-300/50">
                  <Keyboard className="h-5 w-5 shrink-0 text-violet-600" />
                  <input
                    type="text"
                    aria-label="Meeting ID"
                    placeholder="Enter Meeting ID"
                    value={joinId}
                    onChange={(e) => setJoinId(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={
                    isJoining || !joinId.trim() || !isLoaded || !isSignedIn
                  }
                  className="group shrink-0 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isJoining ? "Joining..." : "Join"}
                  <ArrowRight className="ml-2 inline h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-5">
          <div className="relative flex w-full flex-col overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/80 via-sky-100/60 to-blue-300/70 p-6 shadow-[0_10px_40px_rgba(59,130,246,0.18)] backdrop-blur-xl">
            {/* Soft glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-300/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-sky-200/40 blur-3xl" />

            <p className="z-10 text-sm font-medium text-slate-800">
              Hi, {userName}
            </p>

            {/* Current time */}
            <div className="z-10 flex flex-col items-center py-6">
              <h2 className="text-5xl font-light tracking-wide text-slate-900 md:text-6xl">
                {currentTime.toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </h2>

              <p className="mt-3 text-sm font-medium text-blue-600">
                {currentTime.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>

            {/* User information */}
            <div className="z-10 flex flex-wrap items-center gap-3 text-xs">
              <p className="text-slate-600">
                Logged in as:{" "}
                <span className="font-medium text-slate-900">{userEmail}</span>
              </p>

              {stats?.plan === "premium" ? (
                <span className="rounded-full bg-blue-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                  Premium
                </span>
              ) : (
                <span className="rounded-full bg-slate-200 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-700">
                  {stats?.plan || "—"}
                </span>
              )}
            </div>

            {/* Monthly meeting statistics */}
            <div className="z-10 mt-4 flex items-center justify-between rounded-2xl bg-white/50 px-4 py-3 text-xs backdrop-blur">
              <span className="text-slate-600">Monthly Meetings</span>

              <span className="font-mono text-slate-800">
                {!stats
                  ? "—"
                  : stats.monthlyLimit != null
                    ? `${stats.monthlyCount || 0}/${stats.monthlyLimit} used`
                    : `${stats.monthlyCount || 0} Created (Unlimited)`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;