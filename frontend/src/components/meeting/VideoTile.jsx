import React, { useEffect, useRef } from "react";
import { UserIcon, VideoOffIcon, MicOffIcon } from "lucide-react";

const VedioTile = ({
  stream,
  name,
  isLocal = false,
  audioEnabled = true,
  videoEnabled = true,
}) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div
      className={`group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl bg-[#0b1230] shadow-lg shadow-slate-900/10 transition-all duration-300 ${
        isLocal
          ? "ring-2 ring-slate-300"
          : "ring-1 ring-slate-900/10 hover:ring-indigo-400/60"
      }`}
    >
      {/* video */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={isLocal}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          videoEnabled ? "opacity-100" : "pointer-events-none absolute opacity-0"
        } ${isLocal ? "-scale-x-100" : ""}`}
      />

      {/* camera off placeholder */}
      {!videoEnabled && (
        <div className="z-10 flex flex-col items-center justify-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-indigo-400/40 bg-indigo-900/60 text-2xl font-semibold uppercase text-indigo-200 shadow-inner sm:h-20 sm:w-20 sm:text-3xl">
            {name ? name.charAt(0) : <UserIcon className="h-8 w-8" />}
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm">
            <VideoOffIcon className="h-3.5 w-3.5 text-red-400" />
            Camera Off
          </span>
        </div>
      )}

      {/* name pill, bottom-left */}
      <div className="absolute bottom-3 left-3 z-20 flex max-w-[80%] items-center gap-2">
        <span
          className={`flex items-center gap-2 truncate rounded-lg border px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md sm:text-sm ${
            isLocal
              ? "border-white/10 bg-slate-700/90"
              : "border-white/20 bg-slate-900/50"
          }`}
        >
          <span className="truncate">
            {name}
            {isLocal ? " (You)" : ""}
          </span>
          {!audioEnabled && (
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-600 text-white">
              <MicOffIcon className="h-3 w-3" />
            </span>
          )}
        </span>
      </div>
    </div>
  );
};

export default VedioTile;