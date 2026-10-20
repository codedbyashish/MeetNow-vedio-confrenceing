import { useCallback, useState } from "react";
import { dummyInitialChatMessages } from "../assets/asset";

export const useChat = (_roomId, user) => {
  const [message, setMessages] = useState(dummyInitialChatMessages);
  const [unreadCount, setreadCount] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const sendMessage = useCallback(
    (text) => {
      if (!text.trim() || !user) return;
      const message = {
        id: Date.now().toString(),
        text: text.trim(),
        sendMessage: user.name || user.fullName || "You ",
        senderId: user.id,
        time: new Date().toLocaleDateString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, message]);
    },
    [user],
  );

  const toggleChat = useCallback(() => {
    setIsChatOpen((prev) => {
      if (!prev) setreadCount(0);
      return !prev;
    }, []);
  });

  return {
    message,
    sendMessage,
    unreadCount,
    isChatOpen,
    toggleChat,
  };
};
