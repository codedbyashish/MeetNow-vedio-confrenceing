import React from "react";
import { Calendar, Users, MessageSquare } from "lucide-react";

const formatDateTime = (value) =>
  value
    ? new Date(value).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

const SessionCard = ({ session, onOpenDetails, onRejoin }) => {
  const isEnded = session.status === "ended";
  const participants = session.participants?.length ?? 0;
  const messages = session.messages?.length ?? 0;
  const startedAt = session.startedAt ?? session.createdAt;

  return (
    <div className="rounded-3xl bg-white/60 p-5 shadow-sm ring-1 ring-white/60 backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="space-y-3">
        {/* Row 1: ID + status */}
        <div className="flex items-center justify-between gap-3">
          <span className="truncate rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] text-slate-500">
            ID: {session.meetingId}
          </span>

          <span
            className={`flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
              isEnded
                ? "bg-slate-100 text-slate-500"
                : "bg-emerald-50 text-emerald-600"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isEnded ? "bg-slate-400" : "bg-emerald-500"
              }`}
            />
            {isEnded ? "Ended" : "Active"}
          </span>
        </div>

        {/* Row 2: title */}
        <h3 className="truncate text-lg font-medium text-slate-900">
          {session.title || "Instant Meeting"}
        </h3>

        {/* Row 3: date */}
        <p className="flex items-center gap-1.5 text-xs text-slate-400">
          <Calendar className="h-3.5 w-3.5" />
          {formatDateTime(startedAt)}
        </p>

        {/* Row 4: stat tiles */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 rounded-xl bg-slate-100/70 px-3 py-2.5 text-xs text-slate-600">
            <Users className="h-4 w-4 text-blue-500" />
            {participants} Participants
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-slate-100/70 px-3 py-2.5 text-xs text-slate-600">
            <MessageSquare className="h-4 w-4 text-blue-500" />
            {messages} Messages
          </div>
        </div>

        {/* Row 5: actions */}
        <div className="flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onOpenDetails?.(session)}
            className="flex-1 rounded-full bg-slate-100 px-4 py-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-200"
          >
            View Details
          </button>

          {!isEnded && (
            <button
              type="button"
              onClick={() => onRejoin?.(session)}
              className="flex-1 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-blue-700"
            >
              Rejoin
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SessionCard;