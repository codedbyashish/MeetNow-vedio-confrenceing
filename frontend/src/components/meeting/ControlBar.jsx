import { CheckIcon, CopyIcon, MessageSquare, MicIcon, MicOffIcon, PhoneOffIcon, UserIcon, VideoIcon, VideoOffIcon } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";

const ControlBar = ({
  roomId,
  videoEnabled,
  onToggleAudio,
  onToggleVideo,
  audioEnabled,
  onToggleChat,
  onToggleParticipants,
  isChatOpen,
  isParticipantsOpen,
  unreadCount,
  participantCount,
  isHost,
  onLeave,
  onEndMeeting,
}) => {
  const [copied, setCopied] = useState(false);
  const copyMeetingId = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast.success("Meeting Link copied !");
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <footer className="fixed bottom-0 left-0 z-40 flex h-16 w-full items-center justify-center border-t border-gray-200 bg-white/95 px-4 shadow-[0_-2px_12px_rgba(0,0,0,0.05)] backdrop-blur sm:justify-between sm:px-6">
      {/* left info/ copy link  */}
      <div className="hidden items-center gap-3 sm:flex">
        <span className="flex items-center gap-3 font-mono text-xs font-medium tracking-wider text-slate-600">
          Id:{roomId}
          <button
            onClick={copyMeetingId}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 font-sans text-xs font-medium tracking-normal text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-100 active:scale-95"
          >
            {copied ? (
              <CheckIcon className="h-4 w-4 text-green-600" />
            ) : (
              <CopyIcon className="h-4 w-4" />
            )}
            <span>{copied ? "copied" : "copy Link"}</span>
          </button>
        </span>
      </div>
      {/* centre for controls  */}
      <div className="flex items-center gap-2 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:gap-3">
        {/* Audio toggle */}
        <button
          onClick={onToggleAudio}
          className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 active:scale-95 ${
            audioEnabled
              ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
              : "bg-rose-50 text-rose-500 ring-1 ring-rose-200 hover:bg-rose-100"
          }`}
          title={audioEnabled ? "Mute Microphone" : "UnMute Microphone"}
        >
          {audioEnabled ? <MicIcon className="h-5 w-5" /> : <MicOffIcon className="h-5 w-5" />}
        </button>

        {/* video toggle */}
        <button
          onClick={onToggleVideo}
          className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 active:scale-95 ${
            videoEnabled
              ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
              : "bg-rose-50 text-rose-500 ring-1 ring-rose-200 hover:bg-rose-100"
          }`}
          title={videoEnabled ? "Turn off Camera" : "Turn on Camera"}
        >
          {videoEnabled ? <VideoIcon className="h-5 w-5" /> : <VideoOffIcon className="h-5 w-5" />}
        </button>

        {/* chat toggle */}
        <button
          onClick={onToggleChat}
          className={`relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 active:scale-95 ${
            isChatOpen
              ? "bg-blue-100 text-blue-600 ring-1 ring-blue-200 hover:bg-blue-200"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          title="Toggle In-Meeting Chat"
        >
          <MessageSquare className="h-5 w-5" />
          {unreadCount > 0 && !isChatOpen && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-semibold text-white ring-2 ring-white">
              {unreadCount}
            </span>
          )}
        </button>

        {/* participant toggle */}
        <button
          onClick={onToggleParticipants}
          className={`relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 active:scale-95 ${
            isParticipantsOpen
              ? "bg-blue-100 text-blue-600 ring-1 ring-blue-200 hover:bg-blue-200"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          title="Toggle Participants List"
        >
          <UserIcon className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[11px] font-semibold text-white ring-2 ring-white">
            {participantCount}
          </span>
        </button>

        {/* end meeting button */}
        {isHost ? (
          <button
            onClick={onEndMeeting}
            title="End Meeting"
            className="flex h-11 cursor-pointer items-center gap-2 rounded-full bg-rose-500 px-4 text-sm font-semibold text-white shadow-sm shadow-rose-500/30 transition-all hover:bg-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 active:scale-95"
          >
            <PhoneOffIcon className="h-5 w-5" />
            <span className="hidden sm:inline">End Meeting</span>
          </button>
        ) : (
          <button
            onClick={onLeave}
            title="Leave Meeting"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white shadow-sm shadow-rose-500/30 transition-all hover:bg-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 active:scale-95"
          >
            <PhoneOffIcon className="h-5 w-5" />
          </button>
        )}
      </div>
      {/* right placeholder */}
      <div className="hidden items-center sm:flex">
        <span className="text-sm font-semibold tracking-tight text-gray-700">
          MeetingNow-Room
        </span>
      </div>
    </footer>
  );
};

export default ControlBar;