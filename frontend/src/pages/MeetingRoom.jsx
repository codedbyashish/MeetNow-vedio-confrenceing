import React, { useCallback, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { dummyMeetingDetails, dummyUser } from "../assets/asset";
import VeidoGrid from "../components/meeting/VideoGrid";
import useWebRTC from "../hooks/userWebRTC";
import ChatPannel from "../components/meeting/ChatPannel";
import { useChat } from "../hooks/useChat";
import ParticipantList from "../components/meeting/ParticipantList";
import ControlBar from "../components/meeting/ControlBar";
import toast from "react-hot-toast";

function MeetingRoom() {
  const { meetingId } = useParams();
  const naviagte = useNavigate();
  const userdata = dummyUser;
  const [meeting, setMeeting] = useState(null);
  const [loadingMeeting, setLoadingMeeting] = useState(true);

  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  // fecth meeting details to verify validity  before enable webrtc and chat features
  useEffect(() => {
    const fetchMeeting = async () => {
      try {
        const token = await getToken();
        const res= await api.get(`/api/meetings/${meetingId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });
        if (res.data.meeting.status === "ended") {
          toast.error("Meeting has ended");
          naviagte("/dashboard");
          return;
        }
        setMeeting(res.data.meeting);
      } catch (error) {
       const errorMessage = error.response?.data?.message || "Failed to fetch meeting details";
        toast.error(errorMessage);
        naviagte("/dashboard");
      }finally {
        setLoadingMeeting(false);
      }
    }
    fetchMeeting();

  }, [meetingId]);

  const handleMeetingEnded = useCallback(() => {
    naviagte("/dashboard");
  }, [naviagte]);

  // web rtc
   const {
    videoStream,
    remoteUsers,
    audioEnabled,
    videoEnabled,
    toggleVideo,
    toggleAudio,
    endMeeting,
  } = useWebRTC(meetingId, userdata, handleMeetingEnded);
  // chat drawer 
  const {message,
    sendMessage,
    unreadCount,
    isChatOpen,
    toggleChat}=useChat(meetingId,userdata)
  const isHost = true;

  const handleLeave = () => {
    toast.success("You Left the  Meeting ")
    naviagte("/dashboard")
  };
  const HandleMeeting = () => {
    endMeeting();
    toast.success("Meeting ended by All Participants")
    naviagte("/")
  };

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
      <div className="flex-1 flex overflow-hidden relative">
        {/* veido grid centre  */}
        <VeidoGrid
          videoStream={videoStream}
          remoteUsers={remoteUsers}
          audioEnabled={audioEnabled}
          videoEnabled={videoEnabled}
          toggleVideo={toggleVideo}
          toggleAudio={toggleAudio}
          endMeeting={endMeeting}
        />
        {/* in meeting chat drawer */}
        <ChatPannel 
        isOpen={isChatOpen}
        onClose={toggleChat}
        messages={message}
        onSendMessage={sendMessage}
        currentUser={userdata}
        />

        {/* particpatent drawer */}
        <ParticipantList
        isOpen={isParticipantsOpen}
        onClose={()=>setIsParticipantsOpen(open(false))}
        localUser={userdata}
        localAudio={audioEnabled}
        localVideo={videoEnabled}
        remoteUsers={remoteUsers}
        meetingHostId={dummyUser.id}/>

        
      </div>
      {/* bottom floating control bar  from  this we controlling the both chat pannel particpants  */}
         <ControlBar
         roomId={meetingId||dummyMeetingDetails.meetingId}
         audiEnabled={audioEnabled}
         videoEnabled={videoEnabled}
         onToggleAudio={toggleAudio}
         onToggleVideo={toggleVideo}
         onToggleChat={toggleChat}
         onToggleParticipants={() => setIsParticipantsOpen((prev) => !prev)}
         isChatOpen={isChatOpen}
         isParticipantsOpen={isParticipantsOpen}
         unreadCount={unreadCount}
         participantCount={1+remoteUsers.length}
         isHost={isHost}
         onLeave={handleLeave}
         onEndMeeting={HandleMeeting}/>
    </div>
  );
}

export default MeetingRoom;
