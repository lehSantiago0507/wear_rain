import React from "react";
import type { Message } from "../../types/wearbot";

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isBot = message.sender === "bot";
  
  // Formata o timestamp (ex: "14:52")
  const formattedTime = message.timestamp.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={`flex w-full mb-3.5 animate-fadeIn ${
        isBot ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`max-w-[80%] px-4 py-2.5 rounded-2xl shadow-sm text-sm transition-all duration-200 relative ${
          isBot
            ? "bg-[#f4f4f5] text-[#1f1f1f] rounded-tl-none border border-gray-100"
            : "bg-[#1f1f1f] text-white rounded-tr-none"
        }`}
      >
        {/* Conteúdo da Mensagem com quebras de linha */}
        <div className="whitespace-pre-line leading-relaxed font-sans font-normal text-left">
          {message.text}
        </div>

        {/* Timestamp */}
        <div
          className={`text-[9px] mt-1 select-none text-right font-sans ${
            isBot ? "text-gray-400" : "text-gray-300"
          }`}
        >
          {formattedTime}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
