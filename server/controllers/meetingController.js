import { sql } from "../config/db";
const genarateMeetingId=()=>{
  const chars =""
  const segment=(len)=>Array.from({length:len},()=> chars[Math.floor(Math.random()*chars.length)]).join("")
  return `${segment(3)}-${segment(3)}-${segment(3)}`
}
// create a new meeting
export const createMetting = async (req, res) => {
  try {
    const { title } = req.body;
    const userId = req.user.id;
    //fetch user deatils &plan
    const users = await sql`SELECT name, plan FROM users WHERE id=${userId}`;
    const userPlan = users[0]?.plan || "free";
    // checking meeting limit
    if (userPlan === "free") {
        const monthlyConstResult=await sql`
        SELECT COUNT(*) as count
        FROM meetings
        WHERE host_id=${userId}
        AND created_at >=date_turnc('month',NOW())`;

        const monthlyCount=parseInt(monthlyConstResult[0]?.count || "0")
        if(monthlyCount>=30){
            return res.status(403).json({
               error:"Monthly Limit is reached . free paln includes 30 Meeting per month . Please Upgrade to Permium for unlimited meetings " ,
               limitReached:true,
               monthlyCount,
               limit:30,
            })
        }
    }
    let meetingid=genarateMeetingId()
    //e nsure unique meeting id 
    let existing = await sql `SELECT id  FROM meeting WHERE meeting_id=${meetingid}`
    while(existing.length>0){
      meetingid=genarateMeetingId();
      existing = await sql `SELECT id  FROM meeting WHERE meeting_id=${meetingid}`
    }
     const [meeting]=await sql`
     INSERT INTO meetings(meeting_id,title,host_id,status)VALUES(${meetingid},${title||"Instant Meeting"},${userId},"active")
     RETURNING id,meeting_id,title,host_id,status,created_at`

     const hostName=users[0]?.name||"Host ";
     //INsert host into participants
     await sql`INSERT INTO meeting_participants(meeting_id,user_id,name)
     VALUES(${meeting.id},${userId},${hostName})`

     res.status(201).json({
      meeting:{
        id:meeting.id,
        meetingid:meeting.meeting.id,
        title:meeting.title,
        status:meeting.status,
        createdAt:meeting.created_at,
                                
      }
     })
    
  } catch (error) {
    res.status(500).json({error:error.message})
  }
};
//get meeting id
export const getMeeting = async (req, res) => {

};
//get all the user's sesssion
export const getUserSession = async (req, res) => {};
// get meeting sessiom detail by id
export const getUserSessionDeatils = async (req, res) => {};
// get plan & meeting statistics for user dashboard
export const getMeetingStats = async (req, res) => {};
