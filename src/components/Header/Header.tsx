import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import { useMemo, useState } from 'react';
import Cookies from 'js-cookie'; 
import { Nav, Navbar } from 'react-bootstrap';
import HomeIcon from '../../assets/home.svg?react';
import SearchIcon from '../../assets/lupa.svg?react';
import AddIcon from '../../assets/plus.svg?react';
import LogoutIcon from '../../assets/left-from-bracket.svg?react';

export default function Header() {

  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const isLoggedIn = useMemo(() => {
    return !!Cookies.get('auth_hash'); 
  }, []);

  const handleLogout = () => {
    Cookies.remove('auth_hash'); 
    navigate('/');
    window.location.reload(); 
  };


  const handleSearch = () => {
    if (!searchTerm.trim()) return; 
    // console.log('Buscando por:', searchTerm);
    navigate(`/produtos/pesquisa?query=${encodeURIComponent(searchTerm)}`); 
    setSearchTerm("");
  };


  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <header>
      <Navbar expand="md" className="container_geral container_header navbar-dark">

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">

            {/* 1/3: Icone página Home */}
            <Nav.Item>
              <Link to={"/"} title='Ir para a página inicial'>
                <HomeIcon className="icone_home" />
              </Link>
            </Nav.Item>

            {/* 2/3: Barra de pesquisa central */}
            <Nav.Item className="busca">
              <SearchIcon />
              <input
                className='input-pesquisa'
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="pesquisar"
              />
            </Nav.Item>

            {
              isLoggedIn ? (
                // 3/3: Se logado, botões para pg. Cadastro e Logout
                <Nav.Item className='botoes_direita'>
                  <Link className='botoes' to={"/produtos/cadastro"} title='Cadastrar novos bolos'>
                    <AddIcon height={26} className="add" />
                    <span>Cadastrar</span>
                  </Link>
                  <button className='botoes' onClick={handleLogout} title='Sair / Finalizar sessão'>
                    <LogoutIcon height={26} className="logoutIcon" />
                    <span>Logout</span>
                  </button>
                </Nav.Item>
              ) : (
                // 3/3: Se não logado, botão para pg. Login
                <Nav.Item className='logo_container'>
                  <Link className='logo_container' to={"/login"} title='Fazer login'>
                    <span className="logo_header">Wear Rarin</span>
                  </Link>
                </Nav.Item>
              )
            }

          </Nav>
        </Navbar.Collapse>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="ms-auto"  />
      </Navbar>

    </header>
  )
}
