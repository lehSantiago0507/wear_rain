import type { CardCategoriaProps } from "../types/CardCategoriaProps";
import CategoriaCamiseta from '../assets/imgs/bannerCamisaHome.png';
import CategoriaCalca from '../assets/imgs/bannerCalcaHome.png';
import CategoriaBone from '../assets/imgs/bannerBoneHome.png';

export const categorias: CardCategoriaProps[] = [
  {
    rota: "/produtos/camisetas",
    titulo: "Camisetas",
    classeCss: "card_cacau",
    svgIconeCategoria: <img src={CategoriaCamiseta} className="svg_cacau" />
  },
  {
    rota: "/produtos/calcas",
    titulo: "Calças",
    classeCss: "card_cerimonias",
    svgIconeCategoria: <img src={CategoriaCalca} className="svg_principal" />
  },
  {
    rota: "/produtos/bones",
    titulo: "Bonés",
    classeCss: "card_morango",
    svgIconeCategoria: <img src={CategoriaBone} className="svg_principal" />
  },
];