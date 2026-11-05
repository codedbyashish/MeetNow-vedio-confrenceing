import React from "react";
import { UserIcon, CrownIcon } from "lucide-react";

const formatTime = (value) => {
  if (!value) return "--";
  const date = new Date(value);
  if (isNaN(date.getTime())) return String(value);
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const SessionParticipantsTab = ({ participants = [], host }) => {
  const hostId = host?.id;

  if (participants.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-12 text-sm text-slate-400">
        <UserIcon className="mb-2 h-8 w-8 text-slate-300" />
        <p>No participants were recorded in this meeting session.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {participants.map((p, idx) => {
        const participantUserId = p.user?.id || p.user;
        const isHost = Boolean(
          hostId &&
            participantUserId &&
            participantUserId.toString() === hostId.toString()
        );
        const name = p.name || p.user?.name || "Unknown";
        const email = p.email || p.user?.email;

        return (
          <div
            key={p.id ?? idx}
            className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3 shadow-sm ring-1 ring-slate-100"
          >
            <div className="flex min-w-0 items-center gap-3">
              {/* avatar */}
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-600">
                {name.charAt(0).toUpperCase()}
              </div>

              {/* name + email */}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {name}
                  </p>
                  {isHost && (
                    <CrownIcon
                      className="h-3.5 w-3.5 shrink-0 text-amber-500"
                      fill="currentColor"
                    />
                  )}
                </div>
                {email && (
                  <p className="truncate text-xs text-slate-500">{email}</p>
                )}
              </div>
            </div>

            {/* joined time */}
            <span className="shrink-0 text-xs font-medium text-slate-500">
              Joined: {formatTime(p.joinedAt ?? p.joined_at)}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default SessionParticipantsTab;