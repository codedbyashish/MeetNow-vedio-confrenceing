import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import api from "../config/api.js";
import VideoGrid from "../components/meeting/VideoGrid";
import ChatPannel from "../components/meeting/ChatPannel";
import ParticipantList from "../components/meeting/ParticipantList";
import ControlBar from "../components/meeting/ControlBar";
import Loader from "../components/Loader";
import useWebRTC from "../hooks/userWebRTC";
import { useChat } from "../hooks/useChat";

// Verifies the meeting first, so WebRTC and chat only start for a valid one
function MeetingRoom() {
  const { meetingId } = useParams();
  const navigate = useNavigate();
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user } = useUser();
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      navigate("/");
      return;
    }

    let cancelled = false;

    const fetchMeeting = async () => {
      try {
        const token = await getToken();
        const { data } = await api.get(
          `/api/meetings/${encodeURIComponent(meetingId)}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (cancelled) return;

        if (data.meeting.status === "ended") {
          toast.error("Meeting has ended");
          navigate("/dashboard");
          return;
        }
        setResult({ id: meetingId, meeting: data.meeting });
      } catch (error) {
        if (cancelled) return;
        toast.error(
          error.response?.data?.error ||
            error.response?.data?.message ||
            "Failed to fetch meeting details"
        );
        navigate("/dashboard");
      }
    };

    fetchMeeting();
    return () => {
      cancelled = true;
    };
  }, [meetingId, isLoaded, isSignedIn, getToken, navigate]);

  // Memoized so the hooks don't see a "new" user on every render
  const userData = useMemo(
    () =>
      user
        ? {
            id: user.id,
            name: user.fullName || user.firstName || user.username || "User",
            email: user.primaryEmailAddress?.emailAddress || "",
            imageUrl: user.imageUrl,
          }
        : null,
    [user?.id, user?.fullName, user?.firstName, user?.username, user?.imageUrl]
  );

  if (!userData || result?.id !== meetingId) {
    return <Loader text="Loading meeting details..." />;
  }

  return (
    <Room
      key={meetingId}
      meetingId={meetingId}
      meeting={result.meeting}
      userData={userData}
    />
  );
}

function Room({ meetingId, meeting, userData }) {
  const navigate = useNavigate();
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);

  const handleMeetingEnded = useCallback(() => {
    navigate("/dashboard");
  }, [navigate]);

  const {
    videoStream,
    remoteUsers,
    audioEnabled,
    videoEnabled,
    toggleVideo,
    toggleAudio,
    endMeeting,
  } = useWebRTC(meetingId, userData, handleMeetingEnded);

  const { message, sendMessage, unreadCount, isChatOpen, toggleChat } =
    useChat(meetingId, userData);

  const host = meeting.host;
  const hostId = host?.clerkId || host?.id || host?._id || host;
  const isHost = String(hostId) === userData.id;

  const handleLeave = () => {
    toast.success("You left the meeting");
    navigate("/dashboard");
  };

  const handleEndMeeting = async () => {
    try {
      await endMeeting();
      toast.success("Meeting ended for all participants");
      navigate("/dashboard");
    } catch {
      toast.error("Could not end the meeting");
    }
  };

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-slate-100 font-sans text-slate-800">
      <header className="z-30 flex w-full items-center justify-center border-b border-slate-200 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
          </span>
          <h2 className="max-w-[40vw] truncate text-base font-semibold tracking-tight text-slate-900 sm:max-w-md sm:text-lg">
            {meeting.title}
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
            {meetingId}
          </span>
        </div>
      </header>

      <div className="relative flex flex-1 overflow-hidden">
        <VideoGrid
          videoStream={videoStream}
          remoteUsers={remoteUsers}
          audioEnabled={audioEnabled}
          videoEnabled={videoEnabled}
          toggleVideo={toggleVideo}
          toggleAudio={toggleAudio}
          endMeeting={endMeeting}
        />
        <ChatPannel
          isOpen={isChatOpen}
          onClose={toggleChat}
          messages={message}
          onSendMessage={sendMessage}
          currentUser={userData}
        />
        <ParticipantList
          isOpen={isParticipantsOpen}
          onClose={() => setIsParticipantsOpen(false)}
          localUser={userData}
          localAudio={audioEnabled}
          localVideo={videoEnabled}
          remoteUsers={remoteUsers}
          meetingHostId={hostId}
        />
      </div>

      <ControlBar
        roomId={meetingId}
        audioEnabled={audioEnabled}
        audiEnabled={audioEnabled} // remove whichever ControlBar doesn't use
        videoEnabled={videoEnabled}
        onToggleAudio={toggleAudio}
        onToggleVideo={toggleVideo}
        onToggleChat={toggleChat}
        onToggleParticipants={() => setIsParticipantsOpen((prev) => !prev)}
        isChatOpen={isChatOpen}
        isParticipantsOpen={isParticipantsOpen}
        unreadCount={unreadCount}
        participantCount={1 + remoteUsers.length}
        isHost={isHost}
        onLeave={handleLeave}
        onEndMeeting={handleEndMeeting}
      />
    </div>
  );
}

export default MeetingRoom;