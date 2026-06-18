import React from "react";
import { Bot, X } from "lucide-react";

interface ChatHeaderProps {
  onClose: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ onClose }) => {
  return (
    <div className="bg-[#1f1f1f] text-white px-4 py-3 flex items-center justify-between shadow-md relative z-10">
      <div className="flex items-center gap-3">
        {/* Robô Avatar com Indicador */}
        <div className="relative">
          <div className="bg-white/10 p-2 rounded-full border border-white/20 flex items-center justify-center text-white">
            <Bot size={22} className="stroke-[1.8]" />
          </div>
          {/* Indicador Verde Online */}
          <span className="absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-[#1f1f1f] shadow-sm animate-pulse" />
        </div>

        {/* Textos Informativos */}
        <div className="flex flex-col">
          <span className="font-semibold text-sm tracking-wide font-sans">WearBot</span>
          <span className="text-xs text-gray-300 font-sans flex items-center gap-1.5">
            Online Agora
          </span>
        </div>
      </div>

      {/* Botão de Fechar */}
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-white transition-colors duration-200 p-1.5 hover:bg-white/10 rounded-full focus:outline-none focus:ring-2 focus:ring-white/20"
        aria-label="Fechar chat"
      >
        <X size={20} />
      </button>
    </div>
  );
};

export default ChatHeader;
