import type { Produto } from "../types/Produto";
import type { ProductFilters, OrderStatusResult, ReviewSubmitResult } from "../types/wearbot";

// Mock Database representing clothes, caps, and kids clothing matching WearRarin styling
const MOCK_PRODUCTS: Produto[] = [
  {
    id: "wb-1",
    nome: "Camiseta Wear Classic",
    descricao: "Camiseta de algodão premium com caimento clássico e toque ultra macio.",
    preco: 89.90,
    categorias: ["Masculino", "Camisetas"],
    imagens: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"]
  },
  {
    id: "wb-2",
    nome: "Calça Jeans Denim Slim",
    descricao: "Calça jeans com elastano, modelagem slim fit e lavagem clássica escura.",
    preco: 189.90,
    categorias: ["Masculino", "Calças"],
    imagens: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"]
  },
  {
    id: "wb-3",
    nome: "Boné Aba Curva Street",
    descricao: "Boné strapback clássico em sarja com bordado frontal minimalista.",
    preco: 59.90,
    categorias: ["Masculino", "Bonés"],
    imagens: ["https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"]
  },
  {
    id: "wb-4",
    nome: "Camiseta Wear Minimalist Feminina",
    descricao: "Camiseta gola U em malha modal, corte minimalista e caimento fluido.",
    preco: 79.90,
    categorias: ["Feminino", "Camisetas"],
    imagens: ["https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"]
  },
  {
    id: "wb-5",
    nome: "Calça Jogger Confort Feminina",
    descricao: "Calça jogger de moletom premium leve, ideal para estilo loungewear moderno.",
    preco: 149.90,
    categorias: ["Feminino", "Calças"],
    imagens: ["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"]
  },
  {
    id: "wb-6",
    nome: "Boné Minimalist Rose Feminino",
    descricao: "Boné de sarja macia cor rosa pastel com fecho metálico regulável.",
    preco: 69.90,
    categorias: ["Feminino", "Bonés"],
    imagens: ["https://images.unsplash.com/photo-1534215754734-18e55d13ce35?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"]
  },
  {
    id: "wb-7",
    nome: "Camiseta Wear Kids Play",
    descricao: "Camiseta infantil em algodão orgânico super confortável para brincar.",
    preco: 49.90,
    categorias: ["Infantil", "Camisetas"],
    imagens: ["https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"]
  },
  {
    id: "wb-8",
    nome: "Calça Moletom Soft Kids",
    descricao: "Calça de moletom felpado para crianças, super quentinha e macia.",
    preco: 99.90,
    categorias: ["Infantil", "Calças"],
    imagens: ["https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"]
  },
  {
    id: "wb-9",
    nome: "Boné Kids Smile",
    descricao: "Boné infantil com ajuste em velcro e bordado divertido.",
    preco: 39.90,
    categorias: ["Infantil", "Bonés"],
    imagens: ["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"]
  }
];

const MOCK_ORDERS: Record<string, OrderStatusResult> = {
  "#1010": {
    found: true,
    orderId: "#1010",
    status: "Entregue",
    dataEstimada: "15/06/2026",
    itens: ["1x Camiseta Wear Classic (Preta - M)", "1x Boné Aba Curva Street (Preto)"],
    valorTotal: 149.80,
    mensagem: "Seu pedido foi entregue com sucesso no dia 15/06/2026! 🎉"
  },
  "#2020": {
    found: true,
    orderId: "#2020",
    status: "Em trânsito",
    dataEstimada: "22/06/2026",
    itens: ["1x Calça Jeans Denim Slim (G)"],
    valorTotal: 189.90,
    mensagem: "Seu pedido está com a transportadora e a caminho! A previsão de entrega é até 22/06/2026. 🚚"
  },
  "#3030": {
    found: true,
    orderId: "#3030",
    status: "Aprovado",
    dataEstimada: "25/06/2026",
    itens: ["2x Camiseta Wear Kids Play (P)", "1x Calça Moletom Soft Kids (M)"],
    valorTotal: 199.70,
    mensagem: "Seu pagamento foi aprovado e o pedido está sendo preparado para envio. Previsão de entrega para 25/06/2026. 📦"
  }
};

/**
 * Busca produtos baseando-se em filtros (simula api.get('/products', { params }))
 */
export const getProducts = async (filters?: ProductFilters): Promise<Produto[]> => {
  // Simular atraso de rede (800ms)
  await new Promise(resolve => setTimeout(resolve, 800));

  /* 
   * INTEGRATION PLAN FOR PRODUCTION:
   * import axios from 'axios';
   * const response = await axios.get('/api/products', { params: filters });
   * return response.data;
   */
  
  if (!filters) return MOCK_PRODUCTS;

  return MOCK_PRODUCTS.filter(product => {
    // Filtrar por gênero
    if (filters.gender && !product.categorias.includes(filters.gender)) {
      return false;
    }
    
    // Filtrar por categoria
    if (filters.category && filters.category !== "Todas" && !product.categorias.includes(filters.category)) {
      return false;
    }

    // Filtrar por preço máximo
    if (filters.maxPrice && product.preco > filters.maxPrice) {
      return false;
    }

    return true;
  });
};

/**
 * Consulta o status de um pedido pelo ID (simula api.get(`/orders/${orderId}`))
 */
export const getOrderStatus = async (orderId: string): Promise<OrderStatusResult> => {
  // Simular atraso de rede (800ms)
  await new Promise(resolve => setTimeout(resolve, 800));

  /* 
   * INTEGRATION PLAN FOR PRODUCTION:
   * import axios from 'axios';
   * const response = await axios.get(`/api/orders/${orderId}`);
   * return response.data;
   */

  const normalizedId = orderId.trim().toUpperCase();
  const formattedId = normalizedId.startsWith('#') ? normalizedId : `#${normalizedId}`;

  if (MOCK_ORDERS[formattedId]) {
    return MOCK_ORDERS[formattedId];
  }

  return {
    found: false,
    orderId: formattedId,
    mensagem: `Desculpe, não encontramos o pedido ${formattedId}. Verifique se digitou o código corretamente.`
  };
};

/**
 * Envia uma avaliação de compra (simula api.post('/reviews'))
 */
export const submitReview = async (rating: number, comment?: string): Promise<ReviewSubmitResult> => {
  // Simular atraso de rede (800ms)
  await new Promise(resolve => setTimeout(resolve, 800));

  /* 
   * INTEGRATION PLAN FOR PRODUCTION:
   * import axios from 'axios';
   * const response = await axios.post('/api/reviews', { rating, comment });
   * return response.data;
   */

  console.log(`[API Mock] Review submetida com sucesso: ${rating} estrelas, Comentário: "${comment || 'sem comentário'}"`);

  return {
    success: true,
    mensagem: "Sua avaliação foi registrada com sucesso! Obrigado por nos ajudar a melhorar."
  };
};
