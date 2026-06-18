import React, { useState, useEffect, useRef } from "react";
import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";
import QuickActions from "./QuickActions";
import ChatInput from "./ChatInput";
import ProductSuggestions from "./ProductSuggestions";
import ReviewForm from "./ReviewForm";
import { getProducts, getOrderStatus, submitReview } from "../../services/wearbotService";
import type { Message, ProductFilters } from "../../types/wearbot";

interface ChatWindowProps {
  onClose: () => void;
}

type FlowState =
  | { type: "idle" }
  | {
      type: "finding_clothes";
      step: "gender" | "category" | "size" | "color" | "price";
      filters: ProductFilters;
    }
  | { type: "order_status" }
  | { type: "review" };

const MAIN_ACTIONS = [
  { label: "🔍 Encontrar roupas", value: "find_clothes" },
  { label: "📦 Meu pedido", value: "my_order" },
  { label: "⭐ Avaliar compra", value: "rate_purchase" },
  { label: "💬 Falar com atendente", value: "talk_to_human" },
];

export const ChatWindow: React.FC<ChatWindowProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [flowState, setFlowState] = useState<FlowState>({ type: "idle" });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mensagem Inicial de Boas-Vindas
  useEffect(() => {
    const initChat = () => {
      const welcomeMessage: Message = {
        id: "msg-welcome",
        sender: "bot",
        text: "Olá! 👋 Sou o WearBot, assistente virtual da WearRarin.\n\nPosso ajudar você a encontrar roupas, acompanhar pedidos ou avaliar suas compras.",
        timestamp: new Date(),
        type: "text",
      };
      setMessages([welcomeMessage]);
    };
    initChat();
  }, []);

  // Rola para a mensagem mais recente de forma suave
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const addMessage = (sender: "bot" | "user", text?: string, type: Message["type"] = "text", payload?: any) => {
    const newMsg: Message = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      sender,
      text,
      timestamp: new Date(),
      type,
      payload,
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  // Simula digitação do bot com atraso
  const simulateBotResponse = (text: string, callback?: () => void, delay = 800) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage("bot", text);
      if (callback) callback();
    }, delay);
  };

  // Gerencia cliques em atalhos rápidos / seleções
  const handleActionSelect = async (value: string) => {
    // 1. Encontrar o rótulo legível da ação
    let label = value;
    if (value === "find_clothes") label = "🔍 Encontrar roupas";
    else if (value === "my_order") label = "📦 Meu pedido";
    else if (value === "rate_purchase") label = "⭐ Avaliar compra";
    else if (value === "talk_to_human") label = "💬 Falar com atendente";
    else if (value === "back_to_start") label = "🔙 Voltar ao início";

    // Adiciona a resposta do usuário no chat
    addMessage("user", label);

    // Se o usuário clicar para voltar ao início
    if (value === "back_to_start") {
      setFlowState({ type: "idle" });
      simulateBotResponse("Certo! Como posso ajudar você agora?");
      return;
    }

    // --- MÁQUINA DE ESTADO DO CHATBOT ---

    // ESTADO: IDLE (Ações Principais)
    if (flowState.type === "idle") {
      if (value === "find_clothes") {
        setFlowState({
          type: "finding_clothes",
          step: "gender",
          filters: {},
        });
        simulateBotResponse("Para quem você está procurando roupas?", () => {
          // Adiciona bolha de ações de gênero
          addMessage("bot", undefined, "actions", [
            { label: "Masculino 👨", value: "Masculino" },
            { label: "Feminino 👩", value: "Feminino" },
            { label: "Infantil 👧👦", value: "Infantil" },
          ]);
        });
      } else if (value === "my_order") {
        setFlowState({ type: "order_status" });
        simulateBotResponse(
          "Por favor, digite o número do seu pedido (exemplo: #1010, #2020 ou #3030) ou envie 'voltar' para cancelar:"
        );
      } else if (value === "rate_purchase") {
        setFlowState({ type: "review" });
        simulateBotResponse("Ficamos muito felizes em ouvir você. Avalie sua compra no formulário abaixo:");
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          addMessage("bot", undefined, "review");
        }, 600);
      } else if (value === "talk_to_human") {
        simulateBotResponse(
          "Vou te transferir para um atendente humano agora mesmo! Clique no link abaixo para falar conosco no WhatsApp. 💬",
          () => {
            addMessage("bot", undefined, "whatsapp");
          }
        );
      }
    }

    // ESTADO: ENCONTRAR ROUPAS (Fluxo Sequencial)
    else if (flowState.type === "finding_clothes") {
      const { step, filters } = flowState;

      if (step === "gender") {
        const updatedFilters = { ...filters, gender: value };
        setFlowState({
          type: "finding_clothes",
          step: "category",
          filters: updatedFilters,
        });
        simulateBotResponse(`Perfeito, pesquisando peças no ${value}. Qual categoria você tem interesse?`, () => {
          addMessage("bot", undefined, "actions", [
            { label: "Camisetas 👕", value: "Camisetas" },
            { label: "Calças 👖", value: "Calças" },
            { label: "Bonés 🧢", value: "Bonés" },
            { label: "Todas 🛍️", value: "Todas" },
          ]);
        });
      } else if (step === "category") {
        const updatedFilters = { ...filters, category: value };
        setFlowState({
          type: "finding_clothes",
          step: "size",
          filters: updatedFilters,
        });
        simulateBotResponse("Qual tamanho você prefere?", () => {
          // Se for boné, a opção 'Único' é muito comum
          const sizeOptions =
            value === "Bonés"
              ? [
                  { label: "Tamanho Único", value: "Único" },
                  { label: "Qualquer Tamanho", value: "Todos" },
                ]
              : [
                  { label: "P", value: "P" },
                  { label: "M", value: "M" },
                  { label: "G", value: "G" },
                  { label: "GG", value: "GG" },
                  { label: "Todos", value: "Todos" },
                ];
          addMessage("bot", undefined, "actions", sizeOptions);
        });
      } else if (step === "size") {
        const updatedFilters = { ...filters, size: value === "Todos" ? undefined : value };
        setFlowState({
          type: "finding_clothes",
          step: "color",
          filters: updatedFilters,
        });
        simulateBotResponse("E qual a sua preferência de cor?", () => {
          addMessage("bot", undefined, "actions", [
            { label: "Preto 🖤", value: "Preto" },
            { label: "Branco 🤍", value: "Branco" },
            { label: "Cinza 🩶", value: "Cinza" },
            { label: "Azul 💙", value: "Azul" },
            { label: "Vermelho ❤️", value: "Vermelho" },
            { label: "Qualquer Cor", value: "Qualquer" },
          ]);
        });
      } else if (step === "color") {
        const updatedFilters = { ...filters, color: value === "Qualquer" ? undefined : value };
        setFlowState({
          type: "finding_clothes",
          step: "price",
          filters: updatedFilters,
        });
        simulateBotResponse("Qual a faixa de preço máxima que deseja pagar?", () => {
          addMessage("bot", undefined, "actions", [
            { label: "Até R$ 60", value: "60" },
            { label: "Até R$ 100", value: "100" },
            { label: "Até R$ 200", value: "200" },
            { label: "Sem Limite", value: "unlimited" },
          ]);
        });
      } else if (step === "price") {
        const priceNum = value === "unlimited" ? undefined : parseFloat(value);
        const finalFilters = { ...filters, maxPrice: priceNum };

        setIsTyping(true);
        try {
          // Busca os produtos de forma assíncrona usando o mock/service
          const resultProducts = await getProducts(finalFilters);
          setIsTyping(false);

          addMessage("bot", "Aqui estão as sugestões de produtos que separamos para você:", "products", resultProducts);

          // Volta ao estado idle e pergunta se quer fazer mais alguma coisa
          setFlowState({ type: "idle" });
          setTimeout(() => {
            simulateBotResponse("Posso ajudar em algo mais? Escolha uma das opções abaixo:");
          }, 1200);
        } catch (error) {
          setIsTyping(false);
          simulateBotResponse("Ops, ocorreu um erro ao buscar sugestões. Tente novamente mais tarde.");
          setFlowState({ type: "idle" });
        }
      }
    }
  };

  // Gerencia o envio de texto pelo chat input
  const handleTextSubmit = async (text: string) => {
    // Adiciona o texto enviado pelo usuário no histórico
    addMessage("user", text);

    // Se o usuário pedir para voltar ao início por texto
    if (text.toLowerCase().trim() === "voltar" || text.toLowerCase().trim() === "cancelar") {
      setFlowState({ type: "idle" });
      simulateBotResponse("Certo! Como posso ajudar você agora?");
      return;
    }

    // ESTADO: ORDER STATUS (Aguardando número do pedido)
    if (flowState.type === "order_status") {
      setIsTyping(true);
      try {
        const orderResult = await getOrderStatus(text);
        setIsTyping(false);

        if (orderResult.found) {
          const itemsText = orderResult.itens ? `\n\nItens: \n• ${orderResult.itens.join("\n• ")}` : "";
          const valText = orderResult.valorTotal ? `\nTotal: R$ ${orderResult.valorTotal.toFixed(2).replace(".", ",")}` : "";
          
          addMessage(
            "bot",
            `📦 Status do Pedido: ${orderResult.orderId}\n\nStatus: *${orderResult.status}*\nPrevisão de Entrega: ${orderResult.dataEstimada}${itemsText}${valText}\n\n${orderResult.mensagem}`
          );
        } else {
          addMessage("bot", orderResult.mensagem);
        }

        // Volta ao estado idle
        setFlowState({ type: "idle" });
        setTimeout(() => {
          simulateBotResponse("Posso te ajudar em algo mais?");
        }, 1200);
      } catch (error) {
        setIsTyping(false);
        simulateBotResponse("Erro ao verificar o status do pedido. Tente novamente mais tarde.");
        setFlowState({ type: "idle" });
      }
    }

    // ESTADO: IDLE (Se o usuário digitar aleatoriamente)
    else if (flowState.type === "idle") {
      simulateBotResponse(
        "Ainda não consigo compreender mensagens livres sobre este assunto. Por favor, escolha um dos atalhos rápidos a seguir para conversarmos:"
      );
    } else {
      // Outros estados que requerem cliques estruturados
      simulateBotResponse("Por favor, selecione uma das opções rápidas fornecidas acima para continuar.");
    }
  };

  // Callback ao preencher a avaliação
  const handleReviewSubmit = async (rating: number, comment?: string) => {
    try {
      await submitReview(rating, comment);
      
      // Mensagem de confirmação depois do envio
      setTimeout(() => {
        addMessage(
          "bot",
          `Muito obrigado por sua avaliação de ${rating} estrelas! ⭐\nSua opinião é fundamental para a WearRarin manter seu padrão premium.`
        );
        setFlowState({ type: "idle" });
        
        // Pergunta seguinte
        setTimeout(() => {
          simulateBotResponse("Precisa de mais alguma ajuda?");
        }, 1200);
      }, 500);
    } catch (error) {
      simulateBotResponse("Ocorreu um erro ao processar sua avaliação. Desculpe!");
      setFlowState({ type: "idle" });
    }
  };

  // Retorna se o input deve estar desabilitado
  const isInputDisabled = () => {
    // Se o bot estiver digitando, desabilita
    if (isTyping) return true;
    // Se estiver no fluxo de achar roupas e for um passo de opções estruturadas, desabilita o input livre
    if (flowState.type === "finding_clothes") return true;
    // Se estiver no fluxo de avaliação, desabilita o input livre
    if (flowState.type === "review") return true;
    return false;
  };

  return (
    <div className="flex flex-col h-full bg-[#fafafa]">
      {/* Cabeçalho */}
      <ChatHeader onClose={onClose} />

      {/* Histórico de Mensagens */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
        {messages.map((msg) => (
          <div key={msg.id} className="w-full">
            {/* Bolha de texto comum */}
            {msg.text && <MessageBubble message={msg} />}

            {/* Componentes Especializados injetados no histórico */}
            {msg.type === "actions" && msg.payload && (
              <QuickActions actions={msg.payload} onSelect={handleActionSelect} />
            )}

            {msg.type === "products" && msg.payload && (
              <ProductSuggestions products={msg.payload} />
            )}

            {msg.type === "review" && (
              <ReviewForm onSubmit={handleReviewSubmit} />
            )}

            {msg.type === "whatsapp" && (
              <div className="my-2.5 animate-fadeIn">
                <a
                  href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20mais%20informações."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25d366] text-white font-sans font-semibold px-5 py-2.5 rounded-xl text-xs hover:bg-[#20ba5a] transition-all duration-200 shadow-sm shadow-[#25d366]/20 active:scale-95 cursor-pointer"
                >
                  {/* WhatsApp SVG Icon */}
                  <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.062 5.218 5.282.002 11.692.002c3.11 0 6.033 1.212 8.229 3.412 2.197 2.2 3.407 5.127 3.404 8.239-.005 6.475-5.226 11.692-11.637 11.692-2.003-.001-3.973-.515-5.719-1.492L0 24zm6.59-4.846c1.6.95 3.46 1.458 5.35 1.46 5.393 0 9.78-4.381 9.782-9.773.001-2.61-1.01-5.068-2.85-6.91-1.84-1.84-4.29-2.85-6.9-2.85-5.399 0-9.786 4.38-9.79 9.774-.002 1.902.497 3.762 1.448 5.378L2.55 19.33l3.097-.812zM18.062 14.86c-.337-.168-1.996-.983-2.308-1.097-.31-.115-.537-.168-.763.17-.226.338-.876 1.098-1.074 1.32-.197.225-.395.253-.73.084-.337-.168-1.425-.526-2.716-1.68-1.004-.894-1.68-2-1.877-2.338-.198-.337-.02-.52.148-.687.15-.15.338-.395.507-.59.168-.197.224-.338.338-.563.112-.225.056-.422-.028-.59-.084-.168-.763-1.838-1.045-2.516-.275-.662-.553-.574-.763-.585-.198-.008-.423-.01-.65-.01-.225 0-.59.085-.9.422-.31.338-1.187 1.155-1.187 2.813 0 1.66 1.213 3.262 1.382 3.488.168.225 2.387 3.646 5.78 5.112.808.348 1.438.557 1.93.714.812.257 1.55.22 2.133.134.65-.096 1.997-.816 2.278-1.605.28-.788.28-1.464.197-1.605-.084-.14-.31-.225-.646-.393z" />
                  </svg>
                  Falar no WhatsApp
                </a>
              </div>
            )}
          </div>
        ))}

        {/* Indicador de Digitação (Typing Loader) */}
        {isTyping && (
          <div className="flex w-full mb-3.5 animate-fadeIn justify-start">
            <div className="flex space-x-1.5 p-3 bg-[#f4f4f5] rounded-2xl rounded-tl-none w-16 items-center justify-center border border-gray-100 shadow-sm">
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" />
            </div>
          </div>
        )}

        {/* Ponto de Referência para Rolagem */}
        <div ref={messagesEndRef} />
      </div>

      {/* Caixa de Atalhos Fixos (Se o chatbot estiver no estado IDLE) */}
      {flowState.type === "idle" && !isTyping && (
        <div className="px-4 py-2 bg-[#fafafa] border-t border-gray-100/50">
          <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1.5 font-sans">
            Atalhos Rápidos
          </p>
          <QuickActions actions={MAIN_ACTIONS} onSelect={handleActionSelect} />
        </div>
      )}

      {/* Campo de Texto para Enviar Mensagem */}
      <ChatInput
        onSend={handleTextSubmit}
        disabled={isInputDisabled()}
        placeholder={
          flowState.type === "order_status"
            ? "Digite o número do pedido..."
            : "Escolha uma opção rápida..."
        }
      />
    </div>
  );
};

export default ChatWindow;
