import { useState, useEffect, useRef, useCallback } from "react";
import { socket } from "../config/socket";
import toast from "react-hot-toast";

const ICE_SERVERS = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    { urls: "stun:stun2.l.google.com:19302" },
  ],
};

export const useWebRTC = (roomId, user, onMeetingEnded, enabled = true) => {
  const [localStream, setLocalStream] = useState(null);
  const [remoteUsers, setRemoteUsers] = useState([]); // Array of { socketId, userId, userName, stream, audioEnabled, videoEnabled }
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);

  const peersRef = useRef(new Map()); // socketId -> RTCPeerConnection
  const localStreamRef = useRef(null);
  const pendingCandidatesRef = useRef(new Map()); // socketId -> RTCIceCandidateInit[]

  // Initialize local media stream
  const initLocalStream = useCallback(async () => {
    if (!navigator?.mediaDevices?.getUserMedia) {
      console.warn("getUserMedia unavailable (needs HTTPS or localhost)");
      setAudioEnabled(false);
      setVideoEnabled(false);
      return null;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      localStreamRef.current = stream;
      setLocalStream(stream);
      setAudioEnabled(stream.getAudioTracks().length > 0);
      setVideoEnabled(stream.getVideoTracks().length > 0);
      return stream;
    } catch (error) {
      toast.error("Could not access camera/microphone");
      console.error("Media devices access error:", error);
      // Fallback: try audio only
      try {
        const audioStream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        localStreamRef.current = audioStream;
        setLocalStream(audioStream);
        setAudioEnabled(audioStream.getAudioTracks().length > 0);
        setVideoEnabled(false);
        return audioStream;
      } catch (err) {
        console.error("Audio-only fallback error:", err);
        setAudioEnabled(false);
        setVideoEnabled(false);
        return null;
      }
    }
  }, []);

  const upsertRemoteUser = useCallback((participant) => {
    if (!participant?.socketId) return;
    setRemoteUsers((prev) => {
      const existingIndex = prev.findIndex(
        (u) => u.socketId === participant.socketId,
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          ...participant,
          stream: participant.stream ?? updated[existingIndex].stream ?? null,
        };
        return updated;
      }
      return [
        ...prev,
        {
          socketId: participant.socketId,
          userId: participant.userId ?? null,
          userName: participant.userName || "Participant",
          stream: participant.stream ?? null,
          audioEnabled: participant.audioEnabled ?? true,
          videoEnabled: participant.videoEnabled ?? true,
          isHost: participant.isHost ?? false,
        },
      ];
    });
  }, []);

  const flushPendingCandidates = useCallback(async (socketId, peer) => {
    const queued = pendingCandidatesRef.current.get(socketId);
    if (!queued?.length) return;
    pendingCandidatesRef.current.delete(socketId);
    for (const candidate of queued) {
      try {
        await peer.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (err) {
        console.error("Error adding queued ICE candidate:", err);
      }
    }
  }, []);

  // Create RTCPeerConnection for a target socket
  const createPeerConnection = useCallback(
    (targetSocketId, targetUser, isInitiator = false) => {
      if (peersRef.current.has(targetSocketId)) {
        return peersRef.current.get(targetSocketId);
      }

      const peer = new RTCPeerConnection(ICE_SERVERS);

      // Add local tracks to peer connection
      const localStreamCurrent = localStreamRef.current;
      const hasAudio = Boolean(localStreamCurrent?.getAudioTracks().length);
      const hasVideo = Boolean(localStreamCurrent?.getVideoTracks().length);

      if (localStreamCurrent) {
        localStreamCurrent.getTracks().forEach((track) => {
          peer.addTrack(track, localStreamCurrent);
        });
      }

      // Allow receiving remote audio/video even if local camera/mic are unavailable
      if (isInitiator) {
        if (!hasAudio) {
          peer.addTransceiver("audio", { direction: "recvonly" });
        }
        if (!hasVideo) {
          peer.addTransceiver("video", { direction: "recvonly" });
        }
      }

      // Handle ICE candidates
      peer.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("ice-candidate", {
            targetSocketId,
            senderSocketId: socket.id,
            candidate: event.candidate,
          });
        }
      };

      // Handle incoming remote stream tracks
      peer.ontrack = (event) => {
        const baseStream = event.streams?.[0];
        const remoteStream = baseStream
          ? new MediaStream(baseStream.getTracks())
          : new MediaStream([event.track]);
        setRemoteUsers((prev) => {
          const existingIndex = prev.findIndex(
            (u) => u.socketId === targetSocketId,
          );
          if (existingIndex > -1) {
            const updated = [...prev];
            updated[existingIndex] = {
              ...updated[existingIndex],
              stream: remoteStream,
            };
            return updated;
          }
          return [
            ...prev,
            {
              socketId: targetSocketId,
              userId: targetUser?.userId ?? null,
              userName: targetUser?.userName || "Participant",
              stream: remoteStream,
              audioEnabled: targetUser?.audioEnabled ?? true,
              videoEnabled: targetUser?.videoEnabled ?? true,
            },
          ];
        });
      };

      peersRef.current.set(targetSocketId, peer);
      return peer;
    },
    [],
  );

  // Main WebRTC & Socket signaling setup effect
  useEffect(() => {
    if (!roomId || !user?.id || !enabled) return;

    let isMounted = true;
    const peers = peersRef.current;
    const pendingCandidates = pendingCandidatesRef.current;

    const handleConnect = () => {
      const stream = localStreamRef.current;
      socket.emit("join-room", {
        roomId,
        user: {
          id: user.id,
          userName: user.name || user.userName || "Anonymous",
        },
        audioEnabled: Boolean(stream?.getAudioTracks().length),
        videoEnabled: Boolean(stream?.getVideoTracks().length),
      });
    };

    // 1. Receive all existing users in room
    const handleExistingParticipants = (existingUsers = []) => {
      existingUsers.forEach((existingUser) => {
        if (!existingUser?.socketId || existingUser.socketId === socket.id) {
          return;
        }
        upsertRemoteUser(existingUser);
        const peer = createPeerConnection(
          existingUser.socketId,
          existingUser,
          true,
        );

        // Create offer to existing user
        peer
          .createOffer()
          .then((offer) => peer.setLocalDescription(offer))
          .then(() => {
            socket.emit("offer", {
              targetSocketId: existingUser.socketId,
              callerSocketId: socket.id,
              sdp: peer.localDescription,
            });
          })
          .catch((err) => console.error("Error creating offer:", err));
      });
    };

    // 2. Someone new joined -> add to state
    const handleUserJoined = (newUser) => {
      if (!newUser?.socketId || newUser.socketId === socket.id) return;
      toast(`${newUser.userName} joined the meeting`, { icon: "👋" });
      upsertRemoteUser(newUser);
      createPeerConnection(newUser.socketId, newUser, false);
    };

    // 3. Receive offer from caller
    const handleOffer = async ({ callerSocketId, sdp, caller, callerUser }) => {
      const callerInfo = caller || callerUser;
      if (callerInfo) {
        upsertRemoteUser(callerInfo);
      }
      const peer = createPeerConnection(callerSocketId, callerInfo, false);
      try {
        await peer.setRemoteDescription(new RTCSessionDescription(sdp));
        await flushPendingCandidates(callerSocketId, peer);
        const answer = await peer.createAnswer();
        await peer.setLocalDescription(answer);

        socket.emit("answer", {
          targetSocketId: callerSocketId,
          responderSocketId: socket.id,
          sdp: peer.localDescription,
        });
      } catch (err) {
        console.error("Error handling offer:", err);
      }
    };

    // 4. Receive answer from responder
    const handleAnswer = async ({ responderSocketId, sdp }) => {
      const peer = peersRef.current.get(responderSocketId);
      if (peer) {
        try {
          await peer.setRemoteDescription(new RTCSessionDescription(sdp));
          await flushPendingCandidates(responderSocketId, peer);
        } catch (err) {
          console.error("Error setting remote description from answer:", err);
        }
      }
    };

    // 5. Receive ICE candidate
    const handleIceCandidate = async ({ senderSocketId, candidate }) => {
      if (!senderSocketId || !candidate) return;
      const peer = peersRef.current.get(senderSocketId);
      if (!peer || !peer.remoteDescription) {
        const queued = pendingCandidatesRef.current.get(senderSocketId) || [];
        queued.push(candidate);
        pendingCandidatesRef.current.set(senderSocketId, queued);
        return;
      }
      try {
        await peer.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (err) {
        console.error("Error adding ICE candidate:", err);
      }
    };

    // 6. Handle peer audio toggle
    const handleUserToggledAudio = ({ socketId, audioEnabled: enabledState }) => {
      setRemoteUsers((prev) =>
        prev.map((u) =>
          u.socketId === socketId ? { ...u, audioEnabled: enabledState } : u,
        ),
      );
    };

    // 7. Handle peer video toggle
    const handleUserToggledVideo = ({ socketId, videoEnabled: enabledState }) => {
      setRemoteUsers((prev) =>
        prev.map((u) =>
          u.socketId === socketId ? { ...u, videoEnabled: enabledState } : u,
        ),
      );
    };

    // 8. Handle peer left
    const handleUserLeft = ({ socketId, user: leftUser }) => {
      const peer = peersRef.current.get(socketId);
      if (peer) {
        peer.close();
        peersRef.current.delete(socketId);
      }
      pendingCandidatesRef.current.delete(socketId);
      setRemoteUsers((prev) => {
        const leaving = leftUser || prev.find((u) => u.socketId === socketId);
        if (leaving?.userName) {
          toast(`${leaving.userName} left the meeting`);
        }
        return prev.filter((u) => u.socketId !== socketId);
      });
    };

    // 9. Handle meeting ended by host
    const handleMeetingEnded = ({ message }) => {
      toast.error(message || "This meeting has ended");
      if (onMeetingEnded) {
        onMeetingEnded(message);
      }
    };

    const startSession = async () => {
      const stream = await initLocalStream();

      if (!isMounted) {
        stream?.getTracks().forEach((track) => track.stop());
        return;
      }

      socket.on("connect", handleConnect);
      socket.on("existing-participants", handleExistingParticipants);
      socket.on("user-joined", handleUserJoined);
      socket.on("offer", handleOffer);
      socket.on("answer", handleAnswer);
      socket.on("ice-candidate", handleIceCandidate);
      socket.on("user-toggled-audio", handleUserToggledAudio);
      socket.on("user-toggled-video", handleUserToggledVideo);
      socket.on("user-left", handleUserLeft);
      socket.on("meeting-ended", handleMeetingEnded);

      if (socket.connected) {
        handleConnect();
      } else {
        socket.connect();
      }
    };

    startSession();

    // Cleanup on leave/unmount
    return () => {
      isMounted = false;

      // Stop local tracks
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
        localStreamRef.current = null;
      }

      // Close all peer connections
      peers.forEach((peer) => peer.close());
      peers.clear();
      pendingCandidates.clear();

      // Off socket listeners
      socket.off("connect", handleConnect);
      socket.off("existing-participants", handleExistingParticipants);
      socket.off("user-joined", handleUserJoined);
      socket.off("offer", handleOffer);
      socket.off("answer", handleAnswer);
      socket.off("ice-candidate", handleIceCandidate);
      socket.off("user-toggled-audio", handleUserToggledAudio);
      socket.off("user-toggled-video", handleUserToggledVideo);
      socket.off("user-left", handleUserLeft);
      socket.off("meeting-ended", handleMeetingEnded);

      socket.disconnect();
    };
  }, [
    roomId,
    user?.id,
    user?.name,
    user?.userName,
    enabled,
    createPeerConnection,
    flushPendingCandidates,
    initLocalStream,
    onMeetingEnded,
    upsertRemoteUser,
  ]);

  // Toggle local mic
  const toggleAudio = () => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        const newState = !audioEnabled;
        audioTrack.enabled = newState;
        setAudioEnabled(newState);
        socket.emit("toggle-audio", { roomId, audioEnabled: newState });
      }
    }
  };

  // Toggle local camera
  const toggleVideo = () => {
    if (localStreamRef.current) {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        const newState = !videoEnabled;
        videoTrack.enabled = newState;
        setVideoEnabled(newState);
        socket.emit("toggle-video", { roomId, videoEnabled: newState });
      }
    }
  };

  // End meeting for everyone (Host action)
  const endMeeting = useCallback(async () => {
    if (socket.connected && roomId) {
      socket.emit("end-meeting", { roomId });
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }, [roomId]);

  return {
    localStream,
    videoStream: localStream,
    remoteUsers,
    audioEnabled,
    videoEnabled,
    toggleAudio,
    toggleVideo,
    endMeeting,
  };
};

export default useWebRTC;
