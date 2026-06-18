import React, { useState } from "react";
import { Star } from "lucide-react";

interface ReviewFormProps {
  onSubmit: (rating: number, comment?: string) => Promise<void>;
}

export const ReviewForm: React.FC<ReviewFormProps> = ({ onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;

    setIsSubmitting(true);
    try {
      await onSubmit(rating, comment);
      setSubmitted(true);
    } catch (error) {
      console.error("Erro ao enviar avaliação:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-center my-2 animate-fadeIn">
        <p className="text-emerald-800 text-sm font-semibold font-sans">
          Avaliação enviada com sucesso!
        </p>
        <p className="text-emerald-600 text-xs mt-1 font-sans">
          Agradecemos a sua opinião sobre o produto.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm my-2 max-w-sm animate-fadeIn"
    >
      <h4 className="text-sm font-bold text-gray-800 mb-1 font-sans">
        Avalie sua compra ⭐
      </h4>
      <p className="text-xs text-gray-500 mb-3 font-sans">
        Selecione de 1 a 5 estrelas e adicione um comentário opcional.
      </p>

      {/* Seleção de Estrelas */}
      <div className="flex items-center gap-1.5 mb-3.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            disabled={isSubmitting}
            className="text-gray-300 hover:text-amber-400 focus:outline-none transition-colors duration-150 p-0.5"
          >
            <Star
              size={24}
              className={`${
                star <= (hoverRating || rating)
                  ? "fill-amber-400 text-amber-400"
                  : "text-gray-300"
              } transition-colors duration-150`}
            />
          </button>
        ))}
        {rating > 0 && (
          <span className="text-xs font-semibold text-gray-700 ml-1 font-sans">
            {rating} / 5
          </span>
        )}
      </div>

      {/* Comentário Opcional */}
      <div className="mb-3.5">
        <textarea
          rows={2}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          disabled={isSubmitting}
          placeholder="Seu comentário (opcional)..."
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-sans placeholder-gray-400 focus:outline-none focus:border-gray-800 focus:bg-white transition-colors duration-200 resize-none"
        />
      </div>

      {/* Botão de Enviar */}
      <button
        type="submit"
        disabled={rating === 0 || isSubmitting}
        className="w-full bg-[#1f1f1f] text-white py-2 rounded-xl text-xs font-semibold hover:bg-black transition-colors duration-200 disabled:bg-gray-100 disabled:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
      >
        {isSubmitting ? "Enviando..." : "Enviar Avaliação"}
      </button>
    </form>
  );
};

export default ReviewForm;
