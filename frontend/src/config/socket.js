import {io} from "socket.io-client";

const socket_url =import.meta.env.VITE_BASE_URL || "http://localhost:3000";

export const socket = io(socket_url, {
    autoConnect: false,
    withCredentials: true, // Include cookies in requests
    
});
