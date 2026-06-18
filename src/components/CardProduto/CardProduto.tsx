import type { CardProdutoProps } from '../../types/CardProdutoProps';
import './CardProduto.css';
import camiseta_default from '../../assets/imgs/camiseta-default.png';
import { formatosService } from '../../services/formatosService';


export default function CardProduto({ nome, descricao, preco, imagem, id }: CardProdutoProps) {

  return (
    <div key={id} className="card_produto">
      <img src={(imagem.length > 0) ? `http://localhost:5103/${imagem}` : camiseta_default} alt="Um produto da categoria vestuário" />
      <h2>{nome}</h2>
      <p>{(descricao.length > 0) ? descricao : "Descrição não informada"}</p>
      <div>
        <span>{ formatosService.PrecoBR(preco) }</span>
        <br />
      </div>
    </div>
  )
}
