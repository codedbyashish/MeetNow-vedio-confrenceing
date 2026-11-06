import express from "express";
import { configDotenv } from "dotenv";
import cors from "cors";

const app=express();
app.use(cors({origin:"",credentials:true}))
