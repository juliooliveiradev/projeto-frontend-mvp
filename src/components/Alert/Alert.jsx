import { useEffect } from 'react';
import './Alert.css';

const ICONS = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
};

export default function Alert({ type = 'info', message, onClose, autoClose = 4000 }) {
  useEffect(() => {
    if (!autoClose || !onClose) return undefined;

    const timer = setTimeout(onClose, autoClose);
    return () => clearTimeout(timer);
  }, [autoClose, onClose]);

  if (!message) return null;

  return (
    <div className={`alert alert--${type}`} role="alert">
      <span className="alert__icon" aria-hidden="true">
        {ICONS[type]}
      </span>
      <p className="alert__message">{message}</p>
      {onClose && (
        <button className="alert__close" onClick={onClose} aria-label="Fechar alerta">
          ✕
        </button>
      )}
    </div>
  );
}
