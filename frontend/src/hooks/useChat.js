import { useCallback, useEffect, useRef, useState } from "react";
import { socket } from "../config/socket";

export const useChat = (roomId, user) => {
  const [message, setMessages] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const isChatOpenRef = useRef(isChatOpen);

  useEffect(() => {
    isChatOpenRef.current = isChatOpen;
  }, [isChatOpen]);

  useEffect(() => {
    if (!roomId) return;

    const handleReceiveMessage = (incoming) => {
      setMessages((prev) => {
        if (incoming.id && prev.some((m) => m.id === incoming.id)) {
          return prev;
        }
        return [...prev, incoming];
      });
      if (!isChatOpenRef.current && incoming.senderId !== user?.id) {
        setUnreadCount((count) => count + 1);
      }
    };

    socket.on("receive-chat-message", handleReceiveMessage);
    return () => {
      socket.off("receive-chat-message", handleReceiveMessage);
    };
  }, [roomId, user?.id]);

  const sendMessage = useCallback(
    (text) => {
      const trimmed = text.trim();
      if (!trimmed || !user) return;

      if (socket.connected && roomId) {
        socket.emit("chat-message", {
          roomId,
          message: {
            text: trimmed,
            senderId: user.id,
            senderName: user.name || user.fullName || "You",
          },
        });
      } else {
        const localMessage = {
          id: Date.now().toString(),
          text: trimmed,
          senderName: user.name || user.fullName || "You",
          senderId: user.id,
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, localMessage]);
      }
    },
    [roomId, user],
  );

  const toggleChat = useCallback(() => {
    const next = !isChatOpenRef.current;
    isChatOpenRef.current = next;
    setIsChatOpen(next);
    if (next) {
      setUnreadCount(0);
    }
  }, []);

  return {
    message,
    sendMessage,
    unreadCount,
    isChatOpen,
    toggleChat,
  };
};
