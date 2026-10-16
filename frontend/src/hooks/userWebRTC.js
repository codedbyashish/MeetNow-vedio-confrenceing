import React, { useCallback, useEffect, useRef, useState } from "react";
import { dummyRemoteParticipants } from "../assets/asset";
import toast from "react-hot-toast";

const userWebRTC = (_roomId, user, onMeetingEnded = true) => {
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
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [initLocalStream]);
  // Toggle local mic
  const toogleMic = () => {
    const newState = !audioEnabled;
    setAudioEnabled(newState);
    if (localStreamRef.current) {
        const audioTrack=localStreamRef.current.getAudioTracks()[0];
        if(audioTrack) audioTrack.enabled=newState;

    }
    toast(newState ?"Camera  turned on":"Camera off ",{
        icon:newState?"📹":"📹🔴̸",
    })

    // camera button toggle 
     const toogleVeido = () => {
    const newState = !videoEnabled;
    setVideoEnabled(newState);
    if (localStreamRef.current) {
        const videoTrack=localStreamRef.current.getVedioTracks()[0];
        if(videoTrack) videoTrack.enabled=newState;

    }
    toast(newState ?"Microphone turned on":"Microphone muted ",{
        icon:newState?"🎙️":"🔇",
    })

  };
  return <div></div>;
};

export default userWebRTC;
