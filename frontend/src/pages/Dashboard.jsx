import React, { useEffect, useState } from "react";
import { Keyboard, PlusIcon, ShieldIcon, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { dummyStats, dummyUser } from "../assets/asset";

function Dashboard() {
  const user = dummyUser;
  const userName = user.fullName;
  const userEmail = user.primaryEmailAddress.emailAddress;
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [joinId, setJoinId] = useState("");
  const stats = dummyStats;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCreateMeeting = () => {};
  const handleJoinMeeting = (e) => {
    e.preventDefault();
  };

  return (
    <div className='flex min-h-screen w-full flex-col items-center justify-center bg-[url("/dashboard_bg.png")] bg-cover bg-center bg-no-repeat px-4 py-8 font-sans text-slate-800 md:px-8 lg:px-16'>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* left cols */}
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
              <button
                onClick={handleCreateMeeting}
                disabled={isCreating}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_8px_24px_rgba(37,99,235,0.4)] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isCreating ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <PlusIcon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
                )}
                <span>{isCreating ? "Creating..." : "New Meeting"}</span>
              </button>

              <form
                onSubmit={handleJoinMeeting}
                className="flex w-full max-w-sm items-center gap-3"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm transition-all duration-300 focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-300/50">
                  <Keyboard className="h-5 w-5 shrink-0 text-violet-600" />
                  <input
                    type="text"
                    placeholder="Enter Meeting ID"
                    value={joinId}
                    onChange={(e) => setJoinId(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={!joinId.trim()}
                  className="group shrink-0 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Join
                  <ArrowRight className="ml-2 inline h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* right cols */}
        {/* right cols */}
        <div className="lg:col-span-5">
          <div className="relative flex aspect-[2/1] w-full items-center justify-center overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/80 via-sky-100/60 to-blue-200/70 shadow-[0_10px_40px_rgba(59,130,246,0.18)] backdrop-blur-xl">
            {/* soft glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-300/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-sky-200/40 blur-3xl" />

            {/* greeting */}
            <p className="absolute left-6 top-5 z-10 text-sm font-medium text-slate-700">
              Hi, {userName}
            </p>

            {/* time */}
            <div className="z-10 flex flex-col items-center">
              <h2 className="text-5xl font-light tracking-wide text-slate-900 md:text-6xl">
                {currentTime.toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </h2>
              <p className="mt-2 text-xs font-medium uppercase tracking-widest text-slate-500">
                {currentTime.toLocaleDateString("en-US", {
                  weekday: "long",
                  day: "numeric",
                  month: "short",
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
