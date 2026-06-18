import React from "react";
import type { Produto } from "../../types/Produto";

interface ProductSuggestionsProps {
  products: Produto[];
}

export const ProductSuggestions: React.FC<ProductSuggestionsProps> = ({ products }) => {
  // Função para formatar o preço em Real Brasileiro
  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  if (products.length === 0) {
    return (
      <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl p-5 text-center text-gray-500 font-sans text-sm my-2">
        Nenhum produto encontrado com os filtros selecionados. 😕
      </div>
    );
  }

  return (
    <div className="my-2.5 animate-fadeIn">
      {/* Container de Rolagem Horizontal */}
      <div className="flex overflow-x-auto gap-3.5 pb-3 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent snap-x">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex-shrink-0 w-[180px] bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 snap-start flex flex-col"
          >
            {/* Imagem do Produto */}
            <div className="h-[150px] bg-gray-50 overflow-hidden relative group">
              <img
                src={product.imagens[0]}
                alt={product.nome}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>

            {/* Informações */}
            <div className="p-3 flex-1 flex flex-col justify-between">
              <div className="mb-2">
                <h4 className="font-semibold text-xs text-gray-800 line-clamp-1 font-sans">
                  {product.nome}
                </h4>
                <p className="text-[10px] text-gray-500 line-clamp-2 mt-0.5 leading-normal font-sans">
                  {product.descricao}
                </p>
              </div>

              <div>
                <p className="font-bold text-sm text-gray-900 font-sans mb-2">
                  {formatPrice(product.preco)}
                </p>
                <a
                  href={`/produtos/pesquisa?search=${encodeURIComponent(product.nome)}`}
                  onClick={() => {
                    // Impede o redirecionamento se a rota de pesquisa não estiver totalmente operacional ou se preferir tratar no front
                    console.log(`Ver produto: ${product.nome}`);
                  }}
                  className="block text-center bg-[#1f1f1f] text-white py-1.5 rounded-lg text-[10px] font-semibold hover:bg-black transition-colors duration-200 font-sans"
                >
                  Ver Detalhes
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSuggestions;
