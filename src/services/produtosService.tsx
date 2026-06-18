import axios from "axios";
import type { Produto } from "../types/Produto";

const API_BASE = "http://localhost:5103/api";

export const getProdutos = async (): Promise<Produto[]> => {
  try {
    const resposta = await axios.get(`${API_BASE}/Rarin`);
    return resposta.data;
  } catch (error) {
    console.error("Erro ao buscar os dados: ", error);
    throw error;
  }
}

export const deleteProduto = async (idProduto: string): Promise<void> => {
  try {
    await axios.delete(`${API_BASE}/Rarin/${idProduto}`);
  } catch (error) {
    console.error("Erro ao deletar o produto: ", error);
    throw error;
  }
}

export const enviarFotoParaAPI = async (file: File): Promise<string | undefined> => {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await axios.post(`${API_BASE}/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return res.data.filename;
  } catch (error) {
    console.error("Erro no upload da imagem: ", error);
    return undefined;
  }
}

export const postProduto = async (produto: Produto): Promise<void> => {
  try {
    await axios.post(`${API_BASE}/Rarin`, produto);
    
  } catch (error) {
    console.error("Erro ao cadastrar o produto", error);
    throw error;
  }
}

export const putProduto = async (produto: Produto): Promise<void> => {
  try {
    if (!produto.id) {
      throw new Error("ID do produto não informado");
    }
    await axios.put(`${API_BASE}/Rarin/${produto.id}`, produto);
  } catch (error) {
    console.error("Erro ao atualizar o produto", error);
    throw error;
  }
}