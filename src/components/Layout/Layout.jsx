import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <Outlet />
      </main>
      <footer className="layout__footer">
        <div className="page-container">
          <p>
            BookVerse — MVP de Desenvolvimento Front-end Avançado &copy;{' '}
            {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
