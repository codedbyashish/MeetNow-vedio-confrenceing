import { useCallback, useEffect, useRef, useState } from "react";
import { dummyRemoteParticipants } from "../assets/asset";
import toast from "react-hot-toast";

const useWebRTC = (_roomId, user, onMeetingEnded = null) => {
  const [videoStream, setVideoStream] = useState(null);
  const [remoteUsers, setRemoteUsers] = useState(dummyRemoteParticipants);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);

  const localStreamRef = useRef(null);

  const initLocalStream = useCallback(async () => {
    try {
      if (navigator?.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        localStreamRef.current = stream;
        setVideoStream(stream);
        return stream;
      }
    } catch (_error) {
      console.log("Mock WebRTC: running in camera preview fallback mode");
    }

    return null;
  }, []);

  useEffect(() => {
    initLocalStream();

    return () => {
      localStreamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, [initLocalStream]);

  // Toggle local mic
  const toggleAudio = useCallback(() => {
    const newState = !audioEnabled;
    setAudioEnabled(newState);

    const audioTrack = localStreamRef.current?.getAudioTracks()[0];
    if (audioTrack) audioTrack.enabled = newState;

    toast(newState ? "Microphone turned on" : "Microphone muted", {
      icon: newState ? "🎙️" : "🔇",
    });
  }, [audioEnabled]);

  // Toggle local camera
  const toggleVideo = useCallback(() => {
    const newState = !videoEnabled;
    setVideoEnabled(newState);

    const videoTrack = localStreamRef.current?.getVideoTracks()[0];
    if (videoTrack) videoTrack.enabled = newState;

    toast(newState ? "Camera turned on" : "Camera off", {
      icon: newState ? "📹" : "🚫",
    });
  }, [videoEnabled]);

  // End meeting for everyone
  const endMeeting = useCallback(() => {
    if (typeof onMeetingEnded === "function") {
      onMeetingEnded("Meeting Ended");
    }
  }, [onMeetingEnded]);

  return {
    videoStream,
    remoteUsers,
    audioEnabled,
    videoEnabled,
    toggleVideo,
    toggleAudio,
    endMeeting,
  };
};

export default useWebRTC;