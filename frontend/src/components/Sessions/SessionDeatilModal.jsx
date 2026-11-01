import { XIcon } from "lucide-react";
import React, { useState } from "react";

const SessionDeatilModal = ({ session, onClose }) => {
  if (!session) return null;

  const isEnded = session.status === "ended";
  const created = session.createdAt ?? session.startedAt;
  const [activetab, setActivetab] = useState("chat");

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white/90 shadow-2xl ring-1 ring-white/60 backdrop-blur-md"
      >
        <header className="px-6 pt-6">
          {/* modal header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-5">
            <div className="min-w-0 space-y-3">
              <div className="flex items-center gap-3">
                <span className="truncate rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] text-slate-500">
                  ID: {session.meetingId}
                </span>
                <span
                  className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                    isEnded
                      ? "bg-slate-100 text-slate-500"
                      : "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  {isEnded ? "Ended" : "Active"}
                </span>
              </div>

              <h2 className="truncate text-2xl font-semibold text-slate-900">
                {session.title || "Meeting Details"}
              </h2>

              <p className="text-xs text-slate-400">
                Host: {session.host?.name || "Host"}. Created{" "}
                {created ? new Date(created).toLocaleDateString() : "—"}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="shrink-0 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>

          {/* tab title */}
          <div>
            <button
              type="button"
              onClick={() => setActivetab("chat")}
              className={`border-b-2 px-4 py-3 text-sm font-medium transition ${
                activetab === "chat"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Chat Transcript ({session.messages?.length || 0})
            </button>

             <button
              type="button"
              onClick={() => setActivetab("participants")}
              className={`border-b-2 px-4 py-3 text-sm font-medium transition ${
                activetab === "participants"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Participants Log ({session.participants?.length || 0})
            </button>
          </div>

          {/* tab content */}
          <div className="flex-1 p-6 overflow-y-auto min-h-75">
            {activetab==='chat'?(<p>
                Chat list 
            </p>):(<p>
                Particpants list
            </p>)}
          </div>
        </header>
      </div>
    </div>
  );
};

export default SessionDeatilModal;
