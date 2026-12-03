import { ArrowLeftIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import EmptySession from "../components/Sessions/EmptySession";
import SessionCard from "../components/Sessions/SessionCard";
import SessionDeatilModal from "../components/Sessions/SessionDeatilModal";
import { useAuth } from "@clerk/clerk-react";
import api from "../config/api.js";
import { toast } from "react-hot-toast";
import Loader from "../components/Loader.jsx";

function Session() {
  const [sessions, setSession] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { isLoaded, isSignedIn, getToken } = useAuth();

  useEffect(() => {
    const fetchSession = async () => {
      if (!isLoaded || !isSignedIn) return;

      try {
        const token = await getToken();
        if (!token) return;

        const res = await api("/api/meetings/sessions", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setSession(res.data.meetings || []);
      } catch (_error) {
        toast.error("Failed to load meeting sessions");
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [isLoaded, isSignedIn, getToken]);
  const openSessionDeatails=async (sessionId)=>{
   try {
    const token  =await getToken();
    const res =await api.get(`/api/meetings/sessions/${sessionId}`,{
      headers:{Authorization :`Bearer${token},`}
      })
     setSelectedSession(res.data.meeting )
   } catch (_error) {
    toast.error("Could not fetch the session Details ")
   }
  }
  if(loading){
    return <Loader text="Loading meeting history... "/>
  }

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-12">
      {/* title & navigation header */}
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
      >
        <ArrowLeftIcon size={14} />
        Go to Dashboard
      </Link>

      <div className="mt-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Meeting Session
        </h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          View your meeting details, participants, and recordings in one place.
        </p>
      </div>

      {/* session grid / empty state */}
      {sessions.length === 0 ? (
        <EmptySession />
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sessions.map((session) => (
            <SessionCard
              key={session.id ?? session.meetingId}
              session={session}
              onOpenDetails={setSelectedSession}
              onRejoin={() => navigate(`/meeting/${session.meetingId}`)}
            />
          ))}
        </div>
      )}

      {/* session detail modal */}
      <SessionDeatilModal
        session={selectedSession}
        onClose={() => setSelectedSession(null)}
      />
    </main>
  );
}

export default Session;