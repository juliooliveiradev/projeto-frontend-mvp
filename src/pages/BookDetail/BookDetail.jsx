import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import Alert from '../../components/Alert/Alert';
import Button from '../../components/Button/Button';
import RentalModal from '../../components/RentalModal/RentalModal';
import Tooltip from '../../components/Tooltip/Tooltip';
import { useAuth } from '../../hooks/useAuth';
import { useRentals } from '../../hooks/useRentals';
import { useInventory } from '../../hooks/useInventory';
import { useFavorites } from '../../hooks/useFavorites';
import { useAlert } from '../../hooks/useAlert';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { fetchBookById } from '../../services/bookService';
import './BookDetail.css';

export default function BookDetail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isBookAvailableForRent, isBookRentedByUser, rentBook } = useRentals();
  const { mergeBook, inventory } = useInventory();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { showAlert, AlertDisplay } = useAlert();
  const [rawBook, setRawBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showRentalModal, setShowRentalModal] = useState(false);
  const book = useMemo(() => mergeBook(rawBook), [rawBook, inventory, mergeBook]);

  useEffect(() => {
    let cancelled = false;

    async function loadBook() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchBookById(id);
        if (!cancelled) setRawBook(data);
      } catch {
        if (!cancelled) setError('Livro não encontrado ou erro ao carregar.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadBook();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const available = book ? isBookAvailableForRent(book.id) : false;
  const rentedByUser = book ? isBookRentedByUser(book.id) : false;

  function handleRentClick() {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/livro/${id}` } });
      return;
    }
    setShowRentalModal(true);
  }

  function handleRentConfirm(days) {
    const result = rentBook(book.id, days);
    setShowRentalModal(false);

    if (result.success) {
      showAlert('success', result.message);
      setTimeout(() => navigate('/conta'), 1500);
    } else {
      showAlert('error', result.message);
    }
  }

  function handleToggleFavorite() {
    if (book) toggleFavorite(book);
  }

  if (loading) {
    return (
      <div className="page-container">
        <LoadingSpinner message="Carregando detalhes do livro..." />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-state__icon">📖</div>
          <p className="empty-state__title">Livro não encontrado</p>
          <p>{error}</p>
          <Button onClick={() => navigate('/catalogo')} style={{ marginTop: '1rem' }}>
            Voltar ao catálogo
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="book-detail page-container">
      <AlertDisplay />

      <nav className="book-detail__breadcrumb" aria-label="Navegação">
        <Link to="/">Início</Link>
        <span>/</span>
        <Link to="/catalogo">Catálogo</Link>
        <span>/</span>
        <span className="book-detail__current">{book.title}</span>
      </nav>

      <p className="book-detail__path" aria-hidden="true">
        URL atual: <code>{location.pathname}</code>
      </p>

      <div className="book-detail__content">
        <div className="book-detail__cover-section">
          <img src={book.cover} alt={`Capa de ${book.title}`} className="book-detail__cover" />
          <span
            className={`book-detail__status ${available ? 'book-detail__status--available' : 'book-detail__status--unavailable'}`}
          >
            {rentedByUser
              ? 'Alugado por você'
              : book.quantity > 0
                ? `${book.quantity} exemplar(es) disponível(is)`
                : 'Indisponível — estoque esgotado'}
          </span>
        </div>

        <div className="book-detail__info">
          <span className="book-detail__category">{book.category}</span>
          <h1 className="book-detail__title">{book.title}</h1>
          <p className="book-detail__author">por {book.author}</p>

          <div className="book-detail__meta">
            <Tooltip text="Avaliação média dos leitores">
              <span className="book-detail__rating">⭐ {book.rating}/5</span>
            </Tooltip>
            <span>{book.pages} páginas</span>
            <span>Publicado em {book.year}</span>
            <span>Estoque: {book.quantity}</span>
          </div>

          <p className="book-detail__description">{book.description}</p>

          <div className="book-detail__actions">
            <Tooltip
              text={
                !isAuthenticated
                  ? 'Faça login para alugar'
                  : rentedByUser
                    ? 'Você já alugou este livro'
                    : available
                      ? 'Escolha o período de aluguel'
                      : 'Este livro não está disponível'
              }
            >
              <Button
                size="lg"
                disabled={!available || rentedByUser}
                onClick={handleRentClick}
              >
                {rentedByUser ? 'Já alugado' : 'Alugar livro'}
              </Button>
            </Tooltip>

            <Tooltip text={isFavorite(book.id) ? 'Remover dos favoritos' : 'Salvar nos favoritos'}>
              <Button
                variant={isFavorite(book.id) ? 'secondary' : 'outline'}
                size="lg"
                onClick={handleToggleFavorite}
              >
                {isFavorite(book.id) ? '♥ Favoritado' : '♡ Favoritar'}
              </Button>
            </Tooltip>

            {rentedByUser && (
              <Button variant="outline" size="lg" onClick={() => navigate('/conta')}>
                Ver na minha conta
              </Button>
            )}

            <Button variant="ghost" onClick={() => navigate(-1)}>
              ← Voltar
            </Button>
          </div>
        </div>
      </div>

      <RentalModal
        isOpen={showRentalModal}
        bookTitle={book.title}
        onConfirm={handleRentConfirm}
        onCancel={() => setShowRentalModal(false)}
      />
    </div>
  );
}
