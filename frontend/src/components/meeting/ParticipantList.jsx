import { CrownIcon, MicIcon, MicOffIcon, VideoIcon, VideoOffIcon, XIcon } from "lucide-react";
import React from "react";

const ParticipantList = ({
  isOpen,
  onClose,
  localUser,
  localAudio,
  localVideo,
  remoteUsers,
  meetingHostId,
}) => {
  if (!isOpen) return null;
  const allPartricipants = [
    {
      socket: "local",
      userId: localUser?.id,
      userName: `${localUser?.name || "You"} (YOU)`,
      audioEnabled: localAudio,
      videoEnabled: localVideo,
      isLocal: true,
    },
    ...remoteUsers,
  ];

  return (
    <div>
      <aside className="fixed right-0 top-0 z-50 flex h-full w-full flex-col border-l border-gray-200 bg-white text-gray-900 shadow-xl sm:w-80 md:w-96">
        {/* header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
          <h3 className="text-base font-semibold text-gray-900">
            Participants ({allPartricipants.length})
          </h3>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 space-y-3 overflow-auto bg-gray-50 p-4">
          {allPartricipants.map((p) => {
            const isHost = meetingHostId && p.userId === meetingHostId;
            return (
              <div
                key={p.socketId || p.socket?.id || p.socket || p.userId}
                className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm"
              >
                {/* avatar */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-700">
                  {p.userName.charAt(0).toUpperCase()}
                </div>

                {/* name */}
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="flex items-center gap-1.5 truncate text-sm font-medium text-gray-800">
                    {p.userName}
                    {isHost && (
                      <CrownIcon
                        className="h-3.5 w-3.5 shrink-0 text-amber-500"
                        title="Host"
                      />
                    )}
                  </span>
                </div>

                {/* mic & video */}
                <div className="flex items-center gap-2">
                  {p.audioEnabled ? (
                    <MicIcon className="h-5 w-5 text-gray-600" />
                  ) : (
                    <MicOffIcon className="h-5 w-5 text-gray-400" />
                  )}
                  {p.videoEnabled ? (
                    <VideoIcon className="h-5 w-5 text-gray-600" />
                  ) : (
                    <VideoOffIcon className="h-5 w-5 text-rose-500" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
};

export default ParticipantList;