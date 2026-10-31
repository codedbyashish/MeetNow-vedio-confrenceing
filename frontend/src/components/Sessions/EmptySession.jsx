import { ArrowRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const EmptySession = () => {
  return (
    <div className="mx-auto mt-10 flex w-full max-w-3xl flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-8 py-16 text-center backdrop-blur-sm">
      <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
        No meeting history yet
      </h3>

      <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
        Once you create or join a meeting, your sessions, participants, and
        chat logs will appear here.
      </p>

      <Link
        to="/dashboard"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 hover:shadow-md"
      >
        Start a Meeting
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
};

export default EmptySession;