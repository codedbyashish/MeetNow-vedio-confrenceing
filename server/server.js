import express from "express";
import { configDotenv } from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

const app=express();
const allowedOrigins=process.env.ORIGINS?.split(",")
app.use(cors({origin:"",credentials:true}))
app.use(cookieParser())
app.use(express.json())

app.get("/",(req,res)=>res.send("api is live"))
const port =process.env.PORT ||3000;
app.listen(port,()=>{
    console.log(`server is the listen on the at http://localhost:${port}/`);
    
})