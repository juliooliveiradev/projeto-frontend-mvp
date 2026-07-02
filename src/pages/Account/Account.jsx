import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Alert from '../../components/Alert/Alert';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import Tooltip from '../../components/Tooltip/Tooltip';
import { useAuth } from '../../hooks/useAuth';
import { useRentals } from '../../hooks/useRentals';
import { useAlert } from '../../hooks/useAlert';
import {
  calculateFine,
  formatDate,
  getDaysOverdue,
  parseISODate,
} from '../../utils/dateUtils';
import './Account.css';

export default function Account() {
  const { user, logout } = useAuth();
  const {
    getUserRentals,
    getUserActiveRentals,
    getOverdueSummary,
    returnBook,
  } = useRentals();
  const navigate = useNavigate();
  const { showAlert, AlertDisplay } = useAlert();
  const [returnModal, setReturnModal] = useState(null);
  const [showOverdueBanner, setShowOverdueBanner] = useState(true);

  const activeRentals = getUserActiveRentals(user.id);
  const allRentals = getUserRentals(user.id);
  const returnedRentals = allRentals.filter((rental) => rental.returnedAt);
  const { overdueRentals, totalDays, totalFine } = getOverdueSummary(user.id);

  useEffect(() => {
    if (overdueRentals.length > 0) {
      setShowOverdueBanner(true);
    }
  }, [overdueRentals.length]);

  function handleReturnConfirm() {
    if (!returnModal) return;

    const result = returnBook(returnModal.id);
    setReturnModal(null);

    if (result.success) {
      showAlert(result.daysLate > 0 ? 'warning' : 'success', result.message);
    } else {
      showAlert('error', result.message);
    }
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="account page-container">
      <AlertDisplay />

      <div className="account__header">
        <div>
          <h1 className="page-title">Minha Conta</h1>
          <p className="page-subtitle">
            Olá, <strong>{user.name}</strong> — gerencie seus aluguéis e devoluções
          </p>
        </div>
        <Button variant="ghost" onClick={handleLogout}>
          Sair
        </Button>
      </div>

      {showOverdueBanner && overdueRentals.length > 0 && (
        <div className="account__overdue-banner">
          <Alert
            type="error"
            message={`Atenção! Você possui ${overdueRentals.length} livro(s) com devolução atrasada. Total de ${totalDays} dia(s) de atraso. Multa acumulada: R$ ${totalFine.toFixed(2)} (R$ 2,00 por dia).`}
            onClose={() => setShowOverdueBanner(false)}
            autoClose={false}
          />
          <ul className="account__overdue-list">
            {overdueRentals.map((rental) => {
              const daysLate = getDaysOverdue(rental.dueDate);
              const fine = calculateFine(rental.dueDate);
              return (
                <li key={rental.id} className="account__overdue-item">
                  <img src={rental.bookCover} alt="" className="account__overdue-cover" />
                  <div>
                    <strong>{rental.bookTitle}</strong>
                    <p>
                      Prazo de devolução: {formatDate(parseISODate(rental.dueDate))} —
                      {' '}<span className="account__late">{daysLate} dia(s) de atraso</span>
                    </p>
                    <p className="account__fine">Multa: R$ {fine.toFixed(2)}</p>
                  </div>
                  <Tooltip text="Registrar devolução do livro">
                    <Button size="sm" onClick={() => setReturnModal(rental)}>
                      Devolver
                    </Button>
                  </Tooltip>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <section className="account__section">
        <h2 className="account__section-title">Aluguéis ativos</h2>

        {activeRentals.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">📖</div>
            <p className="empty-state__title">Nenhum livro alugado</p>
            <p>Explore o catálogo e alugue seu próximo livro.</p>
            <Button onClick={() => navigate('/catalogo')} style={{ marginTop: '1rem' }}>
              Ver catálogo
            </Button>
          </div>
        ) : (
          <div className="account__rentals">
            {activeRentals.map((rental) => {
              const daysLate = getDaysOverdue(rental.dueDate);
              const isLate = daysLate > 0;

              return (
                <article key={rental.id} className={`account__rental ${isLate ? 'account__rental--late' : ''}`}>
                  <img src={rental.bookCover} alt="" className="account__rental-cover" />
                  <div className="account__rental-info">
                    <h3>{rental.bookTitle}</h3>
                    <p className="account__rental-author">{rental.bookAuthor}</p>
                    <div className="account__rental-dates">
                      <span>Alugado em: {formatDate(parseISODate(rental.startDate))}</span>
                      <span>Devolver até: {formatDate(parseISODate(rental.dueDate))}</span>
                      <span>Período: {rental.daysRented} dia(s)</span>
                    </div>
                    {isLate ? (
                      <p className="account__rental-warning">
                        ⚠ Atrasado há {daysLate} dia(s) — Multa: R$ {calculateFine(rental.dueDate).toFixed(2)}
                      </p>
                    ) : (
                      <p className="account__rental-ok">✓ Dentro do prazo</p>
                    )}
                  </div>
                  <div className="account__rental-actions">
                    <Link to={`/livro/${rental.bookId}`}>
                      <Button variant="outline" size="sm">Ver livro</Button>
                    </Link>
                    <Tooltip text="Devolver livro à biblioteca">
                      <Button size="sm" onClick={() => setReturnModal(rental)}>
                        Devolver
                      </Button>
                    </Tooltip>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {returnedRentals.length > 0 && (
        <section className="account__section">
          <h2 className="account__section-title">Histórico de devoluções</h2>
          <div className="account__history">
            {returnedRentals.map((rental) => (
              <div key={rental.id} className="account__history-item">
                <span>{rental.bookTitle}</span>
                <span>Devolvido em {formatDate(parseISODate(rental.returnedAt))}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <Modal
        isOpen={!!returnModal}
        title="Confirmar devolução"
        message={
          returnModal
            ? `Deseja devolver "${returnModal.bookTitle}"? ${
                getDaysOverdue(returnModal.dueDate) > 0
                  ? `Há ${getDaysOverdue(returnModal.dueDate)} dia(s) de atraso. Multa de R$ ${calculateFine(returnModal.dueDate).toFixed(2)} será aplicada.`
                  : 'A devolução está dentro do prazo.'
              }`
            : ''
        }
        confirmLabel="Confirmar devolução"
        cancelLabel="Cancelar"
        onConfirm={handleReturnConfirm}
        onCancel={() => setReturnModal(null)}
      />
    </div>
  );
}
