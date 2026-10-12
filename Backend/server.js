import express from "express";


const app=express();
 

import ConnectDB from "./db/index.js";
import dotenv from "dotenv";
import {app} from './app.js'

dotenv.config({
  path: "./.env",
});

ConnectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`server in listen on ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("monogo DB connection is fails");
  });

/*
first apporch connect the db 

import { DB_NAME } from "./constant";
const app = express()(async () => {
  try {
    mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
    app.on((error)=>{
        console.log("error",error);
        throw error
    }
    
    )
    app.listen(process.env.PORT,()=>{
   console.log(`app is listig on the port ${process.env.PORT}`);
   
    })
  } catch (error) {
    console.log("database Connection error", error);
  }
})();
*/

