import { useNavigate } from 'react-router-dom';
import Button from '../Button/Button';
import Tooltip from '../Tooltip/Tooltip';
import './BookCard.css';

export default function BookCard({ book, onToggleFavorite, isFavorite = false }) {
  const navigate = useNavigate();

  function handleViewDetails() {
    navigate(`/livro/${book.id}`);
  }

  return (
    <article className="book-card">
      <div className="book-card__cover-wrapper">
        <img
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          className="book-card__cover"
          loading="lazy"
        />
        <span className={`book-card__badge ${book.available ? 'book-card__badge--available' : 'book-card__badge--unavailable'}`}>
          {book.available ? `${book.quantity} disp.` : 'Esgotado'}
        </span>
      </div>

      <div className="book-card__body">
        <span className="book-card__category">{book.category}</span>
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">{book.author}</p>
        <p className="book-card__description">{book.description}</p>

        <div className="book-card__meta">
          <span className="book-card__rating" title={`Nota: ${book.rating}`}>
            ⭐ {book.rating}
          </span>
          <span className="book-card__pages">{book.pages} págs.</span>
          <span className="book-card__stock">
            {book.available ? `${book.quantity} un.` : 'Sem estoque'}
          </span>
        </div>

        <div className="book-card__actions">
          <Button variant="primary" size="sm" onClick={handleViewDetails}>
            Ver detalhes
          </Button>
          <Tooltip text={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}>
            <Button
              variant={isFavorite ? 'secondary' : 'outline'}
              size="sm"
              onClick={() => onToggleFavorite?.(book)}
              aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            >
              {isFavorite ? '♥' : '♡'}
            </Button>
          </Tooltip>
        </div>
      </div>
    </article>
  );
}
