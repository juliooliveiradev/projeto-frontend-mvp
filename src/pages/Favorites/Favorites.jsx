import { useNavigate } from 'react-router-dom';
import BookCard from '../../components/BookCard/BookCard';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import Tooltip from '../../components/Tooltip/Tooltip';
import { useFavorites } from '../../hooks/useFavorites';
import { useAlert } from '../../hooks/useAlert';
import { useState } from 'react';
import './Favorites.css';

export default function Favorites() {
  const { favorites, toggleFavorite, isFavorite, clearFavorites } = useFavorites();
  const navigate = useNavigate();
  const { showAlert, AlertDisplay } = useAlert();
  const [showClearModal, setShowClearModal] = useState(false);

  function handleToggleFavorite(book) {
    toggleFavorite(book);
    showAlert('info', `"${book.title}" removido dos favoritos.`);
  }

  function handleClearConfirm() {
    clearFavorites();
    setShowClearModal(false);
    showAlert('success', 'Todos os favoritos foram removidos.');
  }

  return (
    <div className="favorites page-container">
      <AlertDisplay />

      <div className="favorites__header">
        <div>
          <h1 className="page-title">Meus Favoritos</h1>
          <p className="page-subtitle">
            Livros salvos para leitura futura
          </p>
        </div>

        {favorites.length > 0 && (
          <Tooltip text="Remove todos os livros da lista de favoritos">
            <Button variant="danger" size="sm" onClick={() => setShowClearModal(true)}>
              Limpar lista
            </Button>
          </Tooltip>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">♡</div>
          <p className="empty-state__title">Nenhum favorito ainda</p>
          <p>Explore o catálogo e adicione livros que você gostar de ler.</p>
          <Button onClick={() => navigate('/catalogo')} style={{ marginTop: '1.5rem' }}>
            Explorar catálogo
          </Button>
        </div>
      ) : (
        <>
          <p className="favorites__count">
            {favorites.length}{' '}
            {favorites.length === 1 ? 'livro salvo' : 'livros salvos'}
          </p>
          <div className="favorites__grid">
            {favorites.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isFavorite={isFavorite(book.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        </>
      )}

      <Modal
        isOpen={showClearModal}
        title="Limpar favoritos"
        message="Tem certeza que deseja remover todos os livros da sua lista de favoritos? Esta ação não pode ser desfeita."
        confirmLabel="Sim, limpar tudo"
        cancelLabel="Cancelar"
        variant="danger"
        onConfirm={handleClearConfirm}
        onCancel={() => setShowClearModal(false)}
      />
    </div>
  );
}
