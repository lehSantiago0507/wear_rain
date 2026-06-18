import { useEffect, useState, useRef, type ChangeEvent } from 'react';
import Footer from '../../components/Footer/Footer'
import Header from '../../components/Header/Header'
import './Cadastro.css'
import type { Produto } from '../../types/Produto';
import { deleteProduto, enviarFotoParaAPI, getProdutos, postProduto, putProduto } from '../../services/produtosService';
import { formatosService } from '../../services/formatosService';
import ModalCustomizado from '../../components/ModalCustomizado/ModalCustomizado';
import { NumericFormat } from 'react-number-format';
import EditIcon from '../../assets/pen-to-square.svg?react';
import UploadIcon from '../../assets/upload.svg?react';
import TrashIcon from '../../assets/trash-can.svg?react';

export default function Cadastro() {

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [clicouNaLixeira, setClicouNaLixeira] = useState<boolean>(false);
  const [idParaDeletar, setIdParaDeletar] = useState<string>("");
  const [idParaEditar, setIdParaEditar] = useState<string>("");
  const [aposConfirmacaoDeBoloRemovido, setAposConfirmacaoDeBoloRemovido] = useState<boolean>(false);
  const [propsModalDeErroOuSucesso, setPropsModalDeErroOuSucesso] = useState<{ exibir: boolean, titulo: string, corpo: string }>({ exibir: false, titulo: "", corpo: "" });
  const [nomeProduto, setNomeProduto] = useState<string>("");
  const [categorias, setCategorias] = useState<string>("");
  const [imagem, setImagem] = useState<File | undefined>();
  const [nomeDaImagem, setNomeDaImagem] = useState<string | undefined>();
  const [preco, setPreco] = useState<number | undefined>(undefined);
  const [descricao, setDescricao] = useState<string>("");
  const [bgImageInputColor, setBgImageInputColor] = useState<string>("#ffffff");

  const topoRef = useRef<HTMLDivElement>(null);

  const focarTopo = () => {
    topoRef.current?.scrollIntoView({ behavior: "smooth" });
    topoRef.current?.focus();
  }

  const abrirModalParaConfirmarDelete = (id: string) => {
    setClicouNaLixeira(true);
    setIdParaDeletar(id);
  }

  const cancelarEdicao = () => {
    limparDados();
    setIdParaEditar("");
  }

  const editarBolo = (produto: Produto) => {
    focarTopo();
    setIdParaEditar(produto.id!);

    setNomeProduto(produto.nome);
    setDescricao(produto.descricao ?? "");
    setPreco(produto.preco);
    setCategorias(produto.categorias.join(", "));

    setImagem(undefined);
    setNomeDaImagem(produto.imagens[0]);

    setBgImageInputColor("#ffffff");
  };

  const fecharModalConfirmacaoDelete = () => {
    setClicouNaLixeira(false);
  }

  const fecharModalDeErroOuSucesso = () => {
    setPropsModalDeErroOuSucesso({ ...propsModalDeErroOuSucesso, exibir: false }); // ...spread operator
  }

  const exibirModalDeErroOuSucesso = (titulo: string, corpo: string) => {
    setPropsModalDeErroOuSucesso({ exibir: true, titulo, corpo });
  }

  const removerItemAposConfirmacao = async (id: string) => {
    try {
      await deleteProduto(id);
      setAposConfirmacaoDeBoloRemovido(true);
      await fetchBolos();
      fecharModalConfirmacaoDelete();
    } catch (error) {
      exibirModalDeErroOuSucesso("Erro", "Erro ao deletar o produto");
    }
  }

  const fetchBolos = async () => {
    try {
      const dados = await getProdutos();
      //console.log(dados);
      setProdutos(dados);
    } catch (error) {
      console.error("Erro ao executar getProdutos: ", error);
    }
  }

  const carregarImagem = (img: ChangeEvent<HTMLInputElement>) => {
    const file = img.target.files?.[0];
    if (file?.type.includes("image")) {
      setImagem(file);
      setBgImageInputColor("#5cb85c");
    }
    else {
      setImagem(undefined);
      setBgImageInputColor("#ff2c2c");
    }
  }

  const limparDados = () => {
    setNomeProduto("");
    setCategorias("");
    setImagem(undefined);
    setNomeDaImagem(undefined);
    setPreco(undefined);
    setDescricao("");
    setBgImageInputColor("#ffffff");
  }


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nomeProduto || !categorias || !preco) {
      exibirModalDeErroOuSucesso(
        "Campos obrigatórios",
        "Preencha o nome, categorias e preço do produto"
      );
      return;
    }

    let uploadedFileName = nomeDaImagem;

    if (imagem) {
      uploadedFileName = await enviarFotoParaAPI(imagem);
    }


    const produto: Produto = {
      id: idParaEditar || undefined,
      nome: nomeProduto,
      descricao,
      preco,
      categorias: categorias.toLowerCase().split(",").map(c => c.trim()),
      imagens: uploadedFileName ? [uploadedFileName] : []
    };

    try {
      if (idParaEditar) {
        await putProduto(produto);
        exibirModalDeErroOuSucesso("Sucesso", "Produto atualizado!");
      } else {
        await postProduto(produto);
        exibirModalDeErroOuSucesso("Sucesso", "Novo produto cadastrado!");
      }

      limparDados();
      setIdParaEditar("");
      fetchBolos();
    } catch {
      exibirModalDeErroOuSucesso("Erro", "Erro ao salvar o produto");
    }
  };


  useEffect(() => {
    fetchBolos();
  }, [])



  return (
    <>
      <Header />
      <main>
        <h1 className="acessivel">tela de cadastro e listagem de produtos</h1>

        <form onSubmit={handleSubmit} className="container_cadastro">
          {idParaEditar ? <h2>Editando item</h2> : <h2>Cadastro</h2>}
          <hr />

          <div ref={topoRef} tabIndex={-1} className="box_cadastro">
            <div className="cadastro_coluna1">
              <div className="produtos">
                <label htmlFor="produto">Produto</label>
                <input
                  type="text"
                  id="produto"
                  placeholder='Insira o nome do produto'
                  value={nomeProduto}
                  onChange={e => setNomeProduto(e.target.value)}
                />
              </div>

              <div className="categoria_img">
                <div className="categoria">
                  <label htmlFor="cat">Categoria</label>
                  <input
                    type="text"
                    id="cat"
                    placeholder='Camiseta, Calca, Bone...'
                    value={categorias}
                    onChange={c => setCategorias(c.target.value)}
                  />
                </div>
                <div className="img">
                  <label htmlFor="img">
                    <span>Imagem</span>
                    <div style={{ backgroundColor: bgImageInputColor }}>
                      <UploadIcon height={26} />
                    </div>
                  </label>
                  <input
                    type="file"
                    id="img"
                    accept='image/*'
                    onChange={carregarImagem}
                  />
                </div>
              </div>

              <div className="valor_peso">
                <div className="valor">
                  <label htmlFor="val">Valor</label>
                  <NumericFormat
                    id='val'
                    placeholder='Insira o preço (R$)'
                    value={preco ?? ""}
                    thousandSeparator="."
                    decimalSeparator=','
                    prefix='R$ '
                    decimalScale={2}
                    fixedDecimalScale
                    allowNegative={false}
                    onValueChange={(values) => {
                      setPreco(values.floatValue ?? undefined);
                    }}
                    inputMode='decimal'
                  />
                </div>

              </div>
            </div>

            <div className="cadastro_coluna2">
              <label htmlFor="desc">Descrição</label>
              <textarea
                id="desc"
                maxLength={200}
                placeholder='Escreva detalhes sobre o produto'
                value={descricao}
                onChange={d => setDescricao(d.target.value)}
              />
            </div>
          </div>
          <button className='botaoSubmit' type='submit'>
            {idParaEditar ? "Atualizar dados" : "Cadastrar novo produto"}
          </button>
          {idParaEditar && <button onClick={cancelarEdicao} className='botaoModalCancelar'>Cancelar edição</button>}
        </form>

        <section className="container_lista">
          <h2>Lista</h2>
          <hr />

          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Descrição</th>
                <th>Valor</th>
                <th>Editar</th>
                <th>Excluir</th>
              </tr>
            </thead>
            <tbody>
              {
                produtos.map((b: Produto) => (
                  <tr>
                    <td data-cell="Produto: ">{b.nome}</td>
                    <td data-cell="Categoria: "> {b.categorias.map(c => c.charAt(0).toUpperCase() + c.slice(1)).join(", ")} </td>
                    <td data-cell="Descrição: ">{b.descricao || "Não informado"}</td>
                    <td data-cell="Valor: "> {formatosService.PrecoBR(b.preco)} </td>
                    <td className='alinamentoIconesMobile'>
                      <EditIcon height={26} className='iconesEditDelete' onClick={() => editarBolo(b)} />
                    </td>
                    <td className='alinamentoIconesMobile'>
                      <TrashIcon height={30} className='iconesEditDelete' onClick={() => abrirModalParaConfirmarDelete(b.id!)} />
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </section>
      </main>
      <Footer />
      <ModalCustomizado
        mostrarModalQuando={clicouNaLixeira}
        aoCancelar={fecharModalConfirmacaoDelete}
        titulo='Confirmar exclusão'
        corpo='Tem certeza que deseja remover este item?'
        customizarBotoes={true}
        textoBotaoConfirmacao='Excluir'
        textoBotaoCancelamento='Cancelar'
        aoConfirmar={() => removerItemAposConfirmacao(idParaDeletar)}
        exibirConteudoCentralizado={true}
      />
      <ModalCustomizado
        mostrarModalQuando={aposConfirmacaoDeBoloRemovido}
        aoCancelar={() => setAposConfirmacaoDeBoloRemovido(false)}
        titulo='Sucesso'
        corpo='Produto removido!'
      />
      <ModalCustomizado
        mostrarModalQuando={propsModalDeErroOuSucesso.exibir}
        aoCancelar={fecharModalDeErroOuSucesso}
        titulo={propsModalDeErroOuSucesso.titulo}
        corpo={propsModalDeErroOuSucesso.corpo}
        exibirConteudoCentralizado={true}
      />
    </>
  )
}
