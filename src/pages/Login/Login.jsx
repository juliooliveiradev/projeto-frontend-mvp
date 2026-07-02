import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Alert from '../../components/Alert/Alert';
import Button from '../../components/Button/Button';
import { useAuth } from '../../hooks/useAuth';
import './Login.css';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState(null);
  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || '/conta';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  if (isAuthenticated) {
    return null;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);

    const result =
      mode === 'login'
        ? login(email, password)
        : register(name, email, password);

    if (result.success) {
      setFeedback({ type: 'success', message: result.message });
      setTimeout(() => navigate(redirectTo, { replace: true }), 800);
    } else {
      setFeedback({ type: 'error', message: result.message });
    }
  }

  function switchMode(newMode) {
    setMode(newMode);
    setFeedback(null);
    setName('');
    setEmail('');
    setPassword('');
  }

  return (
    <div className="login page-container">
      <div className="login__card">
        <h1 className="login__title">
          {mode === 'login' ? 'Entrar na biblioteca' : 'Criar conta'}
        </h1>
        <p className="login__subtitle">
          {mode === 'login'
            ? 'Acesse sua conta para alugar e devolver livros.'
            : 'Cadastre-se para começar a alugar livros.'}
        </p>

        {mode === 'login' && (
          <div className="login__demo">
            <p>Conta demo: <code>maria@bookverse.com</code> / <code>123456</code></p>
          </div>
        )}

        {feedback && (
          <Alert
            type={feedback.type}
            message={feedback.message}
            autoClose={feedback.type === 'success' ? 3000 : false}
            onClose={() => setFeedback(null)}
          />
        )}

        <form onSubmit={handleSubmit} className="login__form">
          {mode === 'register' && (
            <div className="login__field">
              <label htmlFor="name">Nome completo</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Seu nome"
                required
              />
            </div>
          )}

          <div className="login__field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="seu@email.com"
              required
            />
          </div>

          <div className="login__field">
            <label htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Mínimo 6 caracteres"
              required
              minLength={mode === 'register' ? 6 : 1}
            />
          </div>

          <Button type="submit" fullWidth size="lg">
            {mode === 'login' ? 'Entrar' : 'Cadastrar'}
          </Button>
        </form>

        <p className="login__switch">
          {mode === 'login' ? (
            <>
              Não tem conta?{' '}
              <button type="button" onClick={() => switchMode('register')}>
                Cadastre-se
              </button>
            </>
          ) : (
            <>
              Já tem conta?{' '}
              <button type="button" onClick={() => switchMode('login')}>
                Faça login
              </button>
            </>
          )}
        </p>

        <Link to="/" className="login__back">
          ← Voltar ao início
        </Link>
      </div>
    </div>
  );
}
