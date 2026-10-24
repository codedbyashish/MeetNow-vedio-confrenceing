import { useCallback, useEffect, useRef, useState } from "react";
import { dummyRemoteParticipants } from "../assets/asset";
import toast from "react-hot-toast";

const useWebRTC = (_roomId, _user, onMeetingEnded = null) => {
  const [videoStream, setVideoStream] = useState(null);
  const [remoteUsers] = useState(dummyRemoteParticipants);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);

  const localStreamRef = useRef(null);

  const stopLocalStream = useCallback(() => {
    localStreamRef.current?.getTracks().forEach((t) => t.stop());
    localStreamRef.current = null;
    setVideoStream(null);
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!navigator?.mediaDevices?.getUserMedia) {
        console.warn("getUserMedia unavailable (needs HTTPS or localhost)");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        localStreamRef.current = stream;
        setVideoStream(stream);
      } catch (error) {
        console.error("getUserMedia failed:", error);
        if (error.name === "NotAllowedError") {
          toast.error("Camera/microphone permission denied");
        } else if (error.name === "NotFoundError") {
          toast.error("No camera or microphone found");
        }
      }
    })();

    return () => {
      cancelled = true;
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    };
  }, []);

  const toggleVideo = useCallback(async () => {
    const stream = localStreamRef.current;
    if (!stream) return toast.error("No camera available");

    const track = stream.getVideoTracks()[0];

    if (track) {
      track.stop();
      stream.removeTrack(track);
      setVideoEnabled(false);
      setVideoStream(new MediaStream(stream.getTracks()));
      toast("Camera off", { icon: "🚫" });
    } else {
      try {
        const cam = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.addTrack(cam.getVideoTracks()[0]);
        setVideoEnabled(true);
        setVideoStream(new MediaStream(stream.getTracks()));
        toast("Camera turned on", { icon: "📹" });
      } catch (error) {
        console.error(error);
        toast.error("Could not access camera");
      }
    }
  }, []);

  const toggleAudio = useCallback(async () => {
    const stream = localStreamRef.current;
    if (!stream) return toast.error("No microphone available");

    const track = stream.getAudioTracks()[0];

    if (track) {
      track.stop();
      stream.removeTrack(track);
      setAudioEnabled(false);
      setVideoStream(new MediaStream(stream.getTracks()));
      toast("Microphone muted", { icon: "🔇" });
    } else {
      try {
        const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.addTrack(mic.getAudioTracks()[0]);
        setAudioEnabled(true);
        setVideoStream(new MediaStream(stream.getTracks()));
        toast("Microphone turned on", { icon: "🎙️" });
      } catch (error) {
        console.error(error);
        toast.error("Could not access microphone");
      }
    }
  }, []);

  const leaveMeeting = useCallback(() => {
    stopLocalStream();
  }, [stopLocalStream]);

  const endMeeting = useCallback(() => {
    stopLocalStream();
    if (typeof onMeetingEnded === "function") onMeetingEnded("Meeting Ended");
  }, [onMeetingEnded, stopLocalStream]);

  return {
    videoStream,
    remoteUsers,
    audioEnabled,
    videoEnabled,
    toggleVideo,
    toggleAudio,
    leaveMeeting,
    endMeeting,
  };
};

export default useWebRTC;
