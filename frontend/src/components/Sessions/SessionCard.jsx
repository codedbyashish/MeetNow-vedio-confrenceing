import React from "react";

const SessionCard = ({ session, OpenDetails, onRejoin }) => {
  const isEnded = session.status === "ended";

  return (
    <div className="rounded-2xl bg-white/70 p-5 shadow-sm ring-1 ring-slate-200 backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="truncate font-mono text-sm font-medium text-slate-700">
            ID: {session.meetingId}
          </span>

          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isEnded
                ? "bg-slate-100 text-rose-500 ring-1 ring-inset ring-slate-200"
                : "bg-green-100 text-green-700 ring-1 ring-inset ring-green-200"
            }`}
          >
            {isEnded ? "Ended" : "Active"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SessionCard;