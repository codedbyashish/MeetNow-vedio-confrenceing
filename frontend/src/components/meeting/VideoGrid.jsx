import React from "react";
import VedioTile from "./VideoTile";

const VeidoGrid = ({
  videoStream,
  remoteUsers = [],
  localUser,
  audioEnabled,
  videoEnabled,
}) => {
  const totalParticipants = 1 + remoteUsers.length;

  const gridClass = () => {
    const base = "grid w-full mx-auto gap-4 sm:gap-5";

    if (totalParticipants === 1) return `${base} grid-cols-1 max-w-4xl`;
    if (totalParticipants === 2)
      return `${base} grid-cols-1 md:grid-cols-2 max-w-5xl`;
    if (totalParticipants === 3)
      return `${base} grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl`;
    if (totalParticipants <= 4)
      return `${base} grid-cols-1 sm:grid-cols-2 max-w-5xl`;
    if (totalParticipants <= 6)
      return `${base} grid-cols-2 lg:grid-cols-3 max-w-6xl`;

    return `${base} grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl`;
  };

  return (
    <div className="flex h-full w-full flex-1 items-center justify-center overflow-y-auto bg-slate-50 px-4 py-6 sm:px-8">
      <div className={gridClass()}>
        {/* local user tile */}
        <VedioTile
          stream={videoStream}
          name={localUser?.name || "You"}
          isLocal={true}
          audioEnabled={audioEnabled}
          videoEnabled={videoEnabled}
        />

        {/* remote user tiles */}
        {remoteUsers.map((remote) => (
          <VedioTile
            key={remote.socketId ?? remote.id}
            stream={remote.stream}
            name={remote.userName ?? remote.name}
            isLocal={false}
            audioEnabled={remote.audioEnabled ?? true}
            videoEnabled={remote.videoEnabled ?? true}
          />
        ))}
      </div>
    </div>
  );
};

export default VeidoGrid;