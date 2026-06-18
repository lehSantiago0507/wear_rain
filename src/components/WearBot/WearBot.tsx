import React, { useState } from "react";
import { Bot, MessageSquare } from "lucide-react";
import ChatWindow from "./ChatWindow";

export const WearBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Botão Flutuante (Floating Action Button) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-[#1f1f1f] text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-300 cursor-pointer flex items-center justify-center border border-white/10 ${
          isOpen ? "rotate-90 bg-gray-800" : ""
        }`}
        aria-label="Abrir WearBot Chatbot"
      >
        {isOpen ? (
          <Bot size={28} className="animate-spin-slow" />
        ) : (
          <div className="relative">
            <MessageSquare size={28} className="stroke-[1.8]" />
            {/* Ponto de notificação piscante para atrair o usuário */}
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-white"></span>
            </span>
          </div>
        )}
      </button>

      {/* Janela do Chatbot com Transição Suave (WhatsApp Business Style) */}
      <div
        className={`fixed bottom-24 right-6 w-[380px] sm:w-[400px] h-[580px] max-h-[calc(100vh-180px)] flex flex-col bg-white rounded-2xl shadow-2xl z-50 overflow-hidden border border-gray-100 transition-all duration-300 origin-bottom-right ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-6 pointer-events-none"
        }`}
      >
        {isOpen && <ChatWindow onClose={() => setIsOpen(false)} />}
      </div>
    </>
  );
};

export default WearBot;
