import React from "react";

const VeidoGrid = ({
  videoStream,
  remoteUsers,
  audioEnabled,
  videoEnabled,
  toggleVideo,
  toggleAudio,
  endMeeting,
}) => {
  const totalParticipants = 1 + remoteUsers.length;
  const gridClass = () => {
    const base = "grid w-full mx-auto gap-4";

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
  // detrmine grid coloum dynamicallly
   return (
  <div className="min-h-screen w-full bg-slate-950 px-4 py-6 sm:px-6 lg:px-8">
    <div
      className={`${gridClass()} items-stretch justify-center gap-4 sm:gap-5 lg:gap-6`}
    >
      {/* local user tile */}
    </div>
  </div>
);
};

export default VeidoGrid;
