import React, { useState, useRef, useEffect } from "react";
import { SendHorizontal } from "lucide-react";

interface ChatInputProps {
  onSend: (text: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  placeholder = "Digite uma mensagem...",
  disabled = false,
}) => {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || disabled) return;
    onSend(value.trim());
    setValue("");
  };

  // Foca automaticamente no input ao abrir/habilitar
  useEffect(() => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus();
    }
  }, [disabled]);

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-2"
    >
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled}
        placeholder={disabled ? "Aguarde a resposta..." : placeholder}
        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-sans placeholder-gray-400 focus:outline-none focus:border-gray-800 focus:bg-white transition-colors duration-200 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className="bg-[#1f1f1f] text-white p-2.5 rounded-xl hover:bg-black transition-colors duration-200 disabled:bg-gray-100 disabled:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
        aria-label="Enviar mensagem"
      >
        <SendHorizontal size={18} />
      </button>
    </form>
  );
};

export default ChatInput;
