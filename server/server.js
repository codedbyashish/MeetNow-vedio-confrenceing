
import express from "express";
import { configDotenv } from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { initDB } from "./config/db.js";
import { clerkMiddleware } from '@clerk/express'
import { handleClerkWebhook } from "./controllers/webhookController.js";
import meetingRouter from "./routes/meetingRoutes.js";

// Load environment variables first
configDotenv();

const app = express();
app.use(clerkMiddleware())

// Allowed frontend origins
const allowedOrigins = process.env.ORIGINS?.split(",") || [];

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(cookieParser());
app.use("/api/clerk",express.raw({type:"application/json"}),handleClerkWebhook)
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is live");
});
app.use("/api/meetings",meetingRouter);

const port = process.env.PORT || 3000;

// Initialize database before starting server
const startServer = async () => {
    try {
        await initDB();

        app.listen(port, () => {
            console.log(`Server is listening at http://localhost:${port}/`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
