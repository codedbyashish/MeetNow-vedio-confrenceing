
import { sql } from "./config/db.js";
//socketio rooms satte roomid

export function setupSocket(io) {
  io.on("connection", (socket) => {
    let currentRoomId = null;
    let currentUser = null;

    // User joins the meeting room
    socket.on("join-room", async ({ roomId, user, audioEnabled = true, videoEnabled = true }) => {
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
        currentUser = user;

        const isHost =meeting.host_id && user?.id && meeting.host_id.toString()=== user.id.toString()
         currentUser={
            socketId: socket.id,
            userId: user.id,
            userName:user?.userName||"Anonymous",
            audioEnabled,
            videoEnabled,
            isHost
        }   
        if(!room.has(roomId)){
            room.set(roomId,new Map())
        }
        const roomParticipants=room.get(roomId)
        // fetch host plan to enforce the participants limits 10 for free .100 for prenium

        const host = await sql`
        
        `
      }
      catch (error) {
        console.error("Error joining meeting:", error);
      }
    });
  });
}
