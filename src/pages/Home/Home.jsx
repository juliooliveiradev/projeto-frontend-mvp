import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import BookCard from '../../components/BookCard/BookCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { useFavorites } from '../../hooks/useFavorites';
import { useInventory } from '../../hooks/useInventory';
import { useAlert } from '../../hooks/useAlert';
import { fetchFeaturedBooks } from '../../services/bookService';
import './Home.css';

export default function Home() {
  const [rawBooks, setRawBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { mergeBooks, inventory } = useInventory();
  const { showAlert, AlertDisplay } = useAlert();
  const books = useMemo(() => mergeBooks(rawBooks), [rawBooks, inventory, mergeBooks]);

  useEffect(() => {
    let cancelled = false;

    async function loadFeatured() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchFeaturedBooks();
        if (!cancelled) setRawBooks(data);
      } catch {
        if (!cancelled) setError('Erro ao carregar os livros em destaque.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadFeatured();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleToggleFavorite(book) {
    const wasFavorite = isFavorite(book.id);
    toggleFavorite(book);
    showAlert(
      wasFavorite ? 'info' : 'success',
      wasFavorite
        ? `"${book.title}" removido dos favoritos.`
        : `"${book.title}" adicionado aos favoritos!`
    );
  }

  return (
    <div className="home">
      <AlertDisplay />

      <section className="hero">
        <div className="hero__content page-container">
          <span className="hero__tag">Sua biblioteca digital</span>
          <h1 className="hero__title">
            Descubra mundos entre <em>páginas</em>
          </h1>
          <p className="hero__subtitle">
            Explore clássicos, distopias e fantasia. Busque, favorite e reserve
            os livros que mais combinam com você.
          </p>
          <div className="hero__actions">
            <Button size="lg" onClick={() => navigate('/catalogo')}>
              Ver catálogo completo
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/favoritos')}>
              Meus favoritos
            </Button>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <strong>8+</strong>
              <span>Títulos</span>
            </div>
            <div className="hero__stat">
              <strong>6</strong>
              <span>Categorias</span>
            </div>
            <div className="hero__stat">
              <strong>4.7</strong>
              <span>Nota média</span>
            </div>
          </div>
        </div>
      </section>

      <section className="featured page-container">
        <h2 className="page-title">Em destaque</h2>
        <p className="page-subtitle">Os livros mais bem avaliados da coleção</p>

        {loading && <LoadingSpinner message="Carregando destaques..." />}

        {error && (
          <div className="empty-state">
            <div className="empty-state__icon">⚠️</div>
            <p className="empty-state__title">Erro ao carregar dados</p>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && books.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__icon">📭</div>
            <p className="empty-state__title">Nenhum livro em destaque</p>
            <p>Tente novamente mais tarde.</p>
          </div>
        )}

        {!loading && !error && books.length > 0 && (
          <div className="featured__grid">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isFavorite={isFavorite(book.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
