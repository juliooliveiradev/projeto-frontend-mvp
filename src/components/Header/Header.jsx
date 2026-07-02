import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import Tooltip from '../Tooltip/Tooltip';
import Button from '../Button/Button';
import { useAuth } from '../../hooks/useAuth';
import './Header.css';

const NAV_LINKS = [
  { to: '/', label: 'Início', end: true },
  { to: '/catalogo', label: 'Catálogo', end: false },
  { to: '/favoritos', label: 'Favoritos', end: false },
];

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  function handleAccountClick() {
    if (isAuthenticated) {
      navigate('/conta');
    } else {
      navigate('/login');
    }
  }

  return (
    <header className="header">
      <div className="header__inner page-container">
        <NavLink to="/" className="header__logo">
          <span className="header__logo-icon">📚</span>
          <span className="header__logo-text">
            Book<span className="header__logo-accent">Verse</span>
          </span>
        </NavLink>

        <nav className="header__nav" aria-label="Navegação principal">
          {NAV_LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `header__link ${isActive ? 'header__link--active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
          {isAuthenticated && (
            <NavLink
              to="/conta"
              className={({ isActive }) =>
                `header__link ${isActive ? 'header__link--active' : ''}`
              }
            >
              Minha Conta
            </NavLink>
          )}
        </nav>

        <div className="header__actions">
          {isAuthenticated ? (
            <>
              <span className="header__user">Olá, {user.name.split(' ')[0]}</span>
              <Tooltip text="Acessar sua conta e aluguéis">
                <Button size="sm" onClick={() => navigate('/conta')}>
                  Conta
                </Button>
              </Tooltip>
              <Button variant="ghost" size="sm" onClick={logout}>
                Sair
              </Button>
            </>
          ) : (
            <Tooltip text="Entrar ou criar conta">
              <Button size="sm" onClick={handleAccountClick}>
                Entrar
              </Button>
            </Tooltip>
          )}
        </div>

        <button
          className="header__menu-toggle"
          aria-label="Abrir menu"
          onClick={() => document.body.classList.toggle('menu-open')}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
