import { useEffect, useState } from 'react';
import Button from '../Button/Button';
import './RentalModal.css';

export default function RentalModal({
  isOpen,
  bookTitle,
  onConfirm,
  onCancel,
}) {
  const [days, setDays] = useState(7);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDays(7);
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleEscape(event) {
      if (event.key === 'Escape') onCancel?.();
    }

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  function handleSubmit(event) {
    event.preventDefault();
    const value = Number(days);

    if (!value || value < 1 || value > 60) {
      setError('Informe um período entre 1 e 60 dias.');
      return;
    }

    onConfirm(value);
  }

  return (
    <div className="modal-overlay" onClick={onCancel} role="presentation">
      <div
        className="modal rental-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rental-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="rental-modal-title" className="modal__title">
          Alugar livro
        </h2>
        <p className="modal__message">
          Escolha por quantos dias deseja alugar <strong>{bookTitle}</strong>.
          A data de devolução será calculada a partir de hoje.
        </p>

        <form onSubmit={handleSubmit} className="rental-modal__form">
          <label htmlFor="rental-days" className="rental-modal__label">
            Período de aluguel (dias)
          </label>
          <input
            id="rental-days"
            type="number"
            min="1"
            max="60"
            value={days}
            onChange={(event) => {
              setDays(event.target.value);
              setError('');
            }}
            className="rental-modal__input"
          />
          {error && <p className="rental-modal__error">{error}</p>}

          <div className="modal__actions">
            <Button type="button" variant="ghost" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit">Confirmar aluguel</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
