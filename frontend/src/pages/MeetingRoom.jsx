import React, { useCallback, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { dummyMeetingDetails, dummyUser } from "../assets/asset";

function MeetingRoom() {
  const { meetingId } = useParams();
  const naviagte = useNavigate();
  const userdata = dummyUser;

  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  const hnadleMeetingEnded = useCallback(() => {
    naviagte("/dashboard");
  }, [naviagte]);
  const isHost = true;

  const handleLeave = () => {};
  const HandleMeeting = () => {};

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-slate-100 font-sans text-slate-800">
  {/* top-bar */}
  <header className="z-30 flex w-full items-center justify-center border-b border-slate-200 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md sm:px-6">
    <div className="flex items-center gap-3">
   
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
      </span>

      <h2 className="max-w-[40vw] truncate text-base font-semibold tracking-tight text-slate-900 sm:max-w-md sm:text-lg">
        {dummyMeetingDetails.title}
      </h2>

      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
        {meetingId || dummyMeetingDetails.meetingId}
      </span>
    </div>
  </header>


  {/* main content area  */}
  <div>
    {/* veido grid centre  */}
      
    {/* in meeting chat drawer */}

    {/* particpatent drawer */}

    {/* bottom floating control bar  */}
  </div>
</div>
  );
}

export default MeetingRoom;
