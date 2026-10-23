import { CheckIcon, CopyIcon } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";

const ControlBar = ({
  roomId,
  videoEnabled,
  onToggleAudio,
  onToggleVideo,
  audiEnabled,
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
    <footer>
      {/* left info/ copy link  */}
      <div className="hidden sm-flex items-center gap-3">
        <span className="text-xs font-medium text-slate-600 font-mono tracking-wider">
          Id:{roomId}
          <button onClick={copyMeetingId} className="">
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span>{copied ? "copied" : "copy Link"}</span>
          </button>
        </span>
      </div>
      {/* centre for controls  */}
      <div></div>
      {/* right placeholder */}
    </footer>
  );
};

export default ControlBar;
