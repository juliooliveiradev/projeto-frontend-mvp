import { useState } from 'react';
import Alert from '../components/Alert/Alert';

export function useAlert() {
  const [alert, setAlert] = useState(null);

  function showAlert(type, message) {
    setAlert({ type, message });
  }

  function hideAlert() {
    setAlert(null);
  }

  function AlertDisplay() {
    if (!alert) return null;

    return (
      <div className="alert-container">
        <Alert type={alert.type} message={alert.message} onClose={hideAlert} />
      </div>
    );
  }

  return { showAlert, hideAlert, AlertDisplay };
}
