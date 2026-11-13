import { sql } from "../config/db";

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
    
  } catch (error) {}
};
//get meeting id
export const getMeeting = async (req, res) => {};
//get all the user's sesssion
export const getUserSession = async (req, res) => {};
// get meeting sessiom detail by id
export const getUserSessionDeatils = async (req, res) => {};
// get plan & meeting statistics for user dashboard
export const getMeetingStats = async (req, res) => {};
