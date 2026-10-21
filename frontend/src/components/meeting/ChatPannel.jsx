import React, { useEffect, useRef, useState } from "react";
import { XIcon, SendIcon, MessageSquareIcon } from "lucide-react";

const formatDateTime = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d)) return String(value);
  const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  const time = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  return `${date}, ${time}`;
};

const ChatPannel = ({ isOpen, onClose, messages = [], onSendMessage, currentUser }) => {
  const [text, setText] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text.trim());
      setText("");
    }
  };

  if (!isOpen) return null;

  return (
    
    <aside className="fixed right-0 top-0 z-50 flex h-full w-full flex-col border-l border-gray-200 bg-white text-gray-900 shadow-xl sm:w-80 md:w-96">
      {/* header */}
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <h3 className="text-base font-semibold text-gray-900">In-Meeting Chat</h3>
        <button
          onClick={onClose}
          className="rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
        >
          <XIcon className="h-5 w-5" />
        </button>
      </div>

      {/* message container */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-gray-50 px-4 py-4">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center text-gray-500">
            <MessageSquareIcon className="mb-3 h-10 w-10 text-gray-300" />
            <p className="font-medium text-gray-700">No Message yet.</p>
            <p className="mt-1 text-sm">Send a message to start chatting with participants</p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.senderId === currentUser?.id;
            return (
              <div
                key={msg.id || index}
                className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
              >
                <span className="mb-1 px-1 text-xs text-gray-500">
                  {formatDateTime(msg.timestamp || msg.createdAt || msg.time)}
                </span>
                <div
                  className={`max-w-[80%] break-words rounded-2xl px-3 py-2 text-sm ${
                    isMe
                      ? "rounded-br-sm bg-blue-600 text-white"
                      : "rounded-bl-sm border border-gray-200 bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-gray-200 bg-white px-3 py-3"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded-full border border-gray-200 bg-gray-100 px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="rounded-full bg-blue-600 p-2 text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <SendIcon className="h-5 w-5" />
        </button>
      </form>
    </aside>
  );
};

export default ChatPannel;