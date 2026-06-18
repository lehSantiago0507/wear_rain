import './Home.css'
import { categorias } from '../../data/categorias';
import type { CardCategoriaProps } from '../../types/CardCategoriaProps';
import CardCategoria from '../../components/CardCategoria/CardCategoria';
import Footer from '../../components/Footer/Footer';
import Header from '../../components/Header/Header';

export default function Home() {

  return (
    <>
      <Header />
      <main className="main_home">
        <section className="secao_logo">
          Confira nossos modelos
        </section>

        <section className="secao_cards">
          <h1 className="acessivel">Pagina inicial</h1>
          {
            categorias.map((c: CardCategoriaProps) => (
              <CardCategoria
                key={c.titulo}
                rota={c.rota}
                titulo={c.titulo}
                classeCss={c.classeCss}
                svgIconeCategoria={c.svgIconeCategoria}
              />
            ))
          }
        </section>
      </main>
      <Footer />
    </>
  )
}
