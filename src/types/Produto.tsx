export interface Produto {
  id: string | undefined;
  nome: string;
  descricao: string;
  preco: number;
  categorias: string[];
  imagens: string[];
}