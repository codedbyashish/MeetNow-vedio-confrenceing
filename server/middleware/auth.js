import { getAuth } from "@clerk/express";
import {sql} from "../config/db.js";

export const protect = async (req, res, next) => {
  const auth = getAuth(req);
  const userId = auth.userId || req.auth?.userId;
  if (!userId) {
    return res
      .status(401)
      .json({ error: "Not authorized ,authentication is required " });
  }
  req.user = { id: userId };
  const userActivePlan=auth.has({plan:"Premium"})?"Premium":"Free";
 const  users= await sql`SELECT * FROM users WHERE id=${userId}`;
 const userPlan=users[0];
 if(userPlan.plan !== userActivePlan){
  await sql`UPDATE users SET plan=${userActivePlan} WHERE id=${userId}`;
 }
  next();
};
