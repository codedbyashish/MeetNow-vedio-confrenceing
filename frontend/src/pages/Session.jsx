import { ArrowLeftIcon } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { dummySessions } from "../assets/asset";
import EmptySession from "../components/Sessions/EmptySession";
import SessionCard from "../components/Sessions/SessionCard";

function Session() {
  const [sessions] = useState(dummySessions);
  const [selectedSession, setSelectedSession] = useState(null);
  const naviagte = useNavigate();
  const openSessionDetails = (sessionId) => {
    const session = sessions.find(
      (s) => s.id === sessionId || s.meetingId === sessionId,
    );
    if (session) setSelectedSession(session);
  };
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
      {/* seesion and grid / empty satate */}
      {sessions.length === 0 ? (
        <EmptySession />
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              OpenDetails={openSessionDetails}
              onRejoin={() => naviagte(`/meeting/${session.meetingId}`)}
            />
          ))}
        </div>
      )}
      
      {/* session deatil model */}
      <p>Session Detail Model</p>
    </main>
  );
}

export default Session;
