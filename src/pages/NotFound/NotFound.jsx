import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import './NotFound.css';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found page-container">
      <div className="not-found__content">
        <span className="not-found__code">404</span>
        <h1 className="not-found__title">Página não encontrada</h1>
        <p className="not-found__message">
          A página que você está procurando não existe ou foi movida.
          Verifique o endereço ou volte para a página inicial.
        </p>
        <div className="not-found__actions">
          <Button size="lg" onClick={() => navigate('/')}>
            Ir para o início
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/catalogo')}>
            Ver catálogo
          </Button>
        </div>
      </div>
    </div>
  );
}
