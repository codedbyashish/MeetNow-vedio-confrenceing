import React, { useEffect, useRef } from "react";
import { UserIcon, VideoOffIcon, MicOffIcon } from "lucide-react";

const VedioTile = ({
  stream,
  name,
  isLocal = false,
  audioEnabled = true,
  videoEnabled = true,
}) => {
  const veidoRef = useRef(null);

  useEffect(() => {
    if (veidoRef.current && stream) {
      veidoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className="group relative flex h-full min-h-[200px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg shadow-black/30 transition-all duration-300 hover:border-slate-600 hover:shadow-xl">
      {/* video element */}
      <video
        ref={veidoRef}
        autoPlay
        playsInline
        muted={isLocal}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          videoEnabled ? "opacity-100" : "pointer-events-none absolute opacity-0"
        } ${isLocal ? "-scale-x-100" : ""}`}
      />

      {/* Camera Off Placeholder */}
      {!videoEnabled && (
        <div className="z-10 flex flex-col items-center justify-center space-y-3">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-700 text-3xl font-semibold uppercase text-slate-200 ring-2 ring-slate-600">
            {name ? name.charAt(0) : <UserIcon className="h-8 w-8" />}
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300">
            <VideoOffIcon className="h-3.5 w-3.5 text-rose-400" />
            Camera Off
          </span>
        </div>
      )}

      {/* bottom info bar overlay */}
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 pt-8">
        <div className="flex items-center justify-between">
          <span className="flex max-w-full items-center gap-2 truncate rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-md sm:text-sm">
            <span className="truncate">
              {name}
              {isLocal ? " (You)" : ""}
            </span>
            {!audioEnabled && (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-500/90 text-white">
                <MicOffIcon className="h-3 w-3" />
              </span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default VedioTile;