import { sql } from "./config/db.js";

// Socket.IO rooms state
const room = new Map();

export function setupSocket(io) {
  io.on("connection", (socket) => {
    let currentRoomId = null;
    let currentUser = null;

    // User joins the meeting room
    socket.on(
      "join-room",
      async ({ roomId, user, audioEnabled = true, videoEnabled = true }) => {
        try {
          // Verify meeting status from the database
          const meeting = await sql`
            SELECT * FROM meetings
            WHERE meeting_id = ${roomId}
          `;

          if (meeting.length === 0 || meeting[0].status !== "active") {
            socket.emit("meeting-ended", {
              message: "Meeting has ended or does not exist",
            });
            return;
          }

          const meetingData = meeting[0];

          currentRoomId = roomId;

          const isHost =
            meetingData.host_id &&
            user?.id &&
            meetingData.host_id.toString() === user.id.toString();

          currentUser = {
            socketId: socket.id,
            userId: user?.id || null,
            userName: user?.userName || "Anonymous",
            audioEnabled,
            videoEnabled,
            isHost,
          };

          if (!room.has(roomId)) {
            room.set(roomId, new Map());
          }

          const roomParticipants = room.get(roomId);

          // Fetch host plan to enforce participant limits
          const host = await sql`
            SELECT plan FROM users
            WHERE id = ${meetingData.host_id}
          `;

          const hostPlan = host[0]?.plan || "free";
          const participantLimit = hostPlan === "premium" ? 100 : 10;

          if (roomParticipants.size >= participantLimit) {
            socket.emit("meeting-ended", {
              message: `Meeting capacity limit reached (max ${participantLimit}). Host must upgrade to premium for up to 100 participants.`,
            });
            return;
          }

          socket.join(roomId);

          // Get all existing participants
          const participants = Array.from(roomParticipants.values());

          // Add new participant to room state
          roomParticipants.set(socket.id, currentUser);

          // Save participant to database if not already present
          const userId = user?.id || null;

          const existingParticipant = await sql`
            SELECT id FROM meeting_participants
            WHERE meeting_id = ${meetingData.id}
            AND (
              (${userId}::text IS NOT NULL AND user_id = ${userId}::text)
              OR name = ${currentUser.userName}
            )
          `;

          if (existingParticipant.length === 0) {
            await sql`
              INSERT INTO meeting_participants (meeting_id, user_id, name)
              VALUES (
                ${meetingData.id},
                ${userId}::text,
                ${currentUser.userName}
              )
            `;
          }
          // Send existing participants to the newly joined user
          socket.emit("existing-participants", participants);

          // Notify existing participants about the new participant
          socket.to(roomId).emit("user-joined", currentUser);
        } catch (error) {
          console.error("Error joining meeting:", error);
          socket.emit("meeting-ended", {
            message: "An error occurred while joining the meeting",
          });
        }
      },
    );

    // webrtc signaling events
    // send the signal to the other user

    // sdp is session description protocol, which is used to describe multimedia communication sessions for the purposes of session announcement, session invitation, and other forms of multimedia session initiation.
    socket.on("offer", ({ targetSocketId, callerSocketId, sdp }) => {
      io.to(targetSocketId).emit("offer", {
        callerSocketId,
        sdp,
        caller: currentUser,
      });
    });

    //webrtc answer event
    // accept the offer and send back the answer
    socket.on("answer", ({ targetSocketId, responderSocketId, sdp }) => {
      io.to(targetSocketId).emit("answer", { responderSocketId, sdp });
    });

    // webrtc ice candidate event
    // send the ice candidate to the other user
    socket.on(
      "ice-candidate",
      ({ targetSocketId, senderSocketId, candidate }) => {
        io.to(targetSocketId).emit("ice-candidate", {
          senderSocketId,
          candidate,
        });
      },
    );

    // auido and video toggle events
    socket.on("toggle-audio", ({ roomId, audioEnabled }) => {
      if (room.has(roomId) && room.get(roomId).has(socket.id)) {
        room.get(roomId).get(socket.id).audioEnabled = audioEnabled;
        // Handle audio toggle logic
      }
      socket
        .to(roomId)
        .emit("user-toggled-audio", { socketId: socket.id, audioEnabled });
    });

    socket.on("toggle-video", ({ roomId, videoEnabled }) => {
      if (room.has(roomId) && room.get(roomId).has(socket.id)) {
        room.get(roomId).get(socket.id).videoEnabled = videoEnabled;
        // Handle video toggle logic
      }
      socket
        .to(roomId)
        .emit("user-toggled-video", { socketId: socket.id, videoEnabled });
    });

    //chat message event -> persist to database and broadcast to all participants
    socket.on("chat-message", async ({ roomId, message }) => {
      try {
        const meeting = await sql`
          SELECT id, status FROM meetings
          WHERE meeting_id = ${roomId}
        `;
        if (meeting.length > 0 && meeting[0].status !== "ended") {
          const meetingId = meeting[0].id;
          const messageText =
            typeof message === "string" ? message : message?.text || "";
          if (!messageText.trim()) return;

          const senderId =
            currentUser?.userId ||
            (typeof message === "object" ? message?.senderId : null) ||
            null;
          const senderName =
            currentUser?.userName ||
            (typeof message === "object" ? message?.senderName : null) ||
            "Anonymous";

          const [savedMessage] = await sql`
            INSERT INTO meeting_messages (meeting_id, sender_id, sender_name, text)
            VALUES (${meetingId}, ${senderId}::text, ${senderName}, ${messageText.trim()})
            RETURNING id, sender_id, sender_name, text, timestamp
          `;

          io.in(roomId).emit("receive-chat-message", {
            id: savedMessage.id,
            senderId: savedMessage.sender_id,
            senderName: savedMessage.sender_name,
            text: savedMessage.text,
            timestamp: savedMessage.timestamp,
            senderSocketId: socket.id,
          });
        }
      } catch (error) {
        console.error("error saving chat message to db:", error);
      }
    });
    //host explicitly ends the meeting
    socket.on("end-meeting", async ({ roomId }) => {
      try {
        await sql`
          UPDATE meetings
          SET status = 'ended', ended_at = NOW()
          WHERE meeting_id = ${roomId}
        `;
        io.in(roomId).emit("meeting-ended", {
          message: "Meeting has been ended by the host",
        });

        room.delete(roomId);
      } catch (error) {
        console.error("Error ending meeting:", error);
      }
    });

    // handle disconnect (reloding window)
    socket.on("disconnect", async ({ }) => {
    if(currentRoomId && room.has(currentRoomId)){
        const roomParticipants = room.get(currentRoomId);
        roomParticipants.delete(socket.id);
        if(roomParticipants.size === 0) {
            room.delete(currentRoomId);
        }else{
            // Notify remaining participants that a user has left
            socket.to(currentRoomId).emit("user-left", { socketId: socket.id });
        }

         
    }
    })
  });
}
