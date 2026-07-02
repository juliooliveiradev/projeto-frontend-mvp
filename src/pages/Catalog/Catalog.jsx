import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BookCard from '../../components/BookCard/BookCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import SearchField from '../../components/SearchField/SearchField';
import Tooltip from '../../components/Tooltip/Tooltip';
import { useFavorites } from '../../hooks/useFavorites';
import { useInventory } from '../../hooks/useInventory';
import { useAlert } from '../../hooks/useAlert';
import { getCategories, searchBooks } from '../../services/bookService';
import './Catalog.css';

export default function Catalog() {
  const location = useLocation();
  const navigate = useNavigate();
  const [rawBooks, setRawBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const categories = getCategories();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { mergeBooks, inventory } = useInventory();
  const { showAlert, AlertDisplay } = useAlert();
  const books = useMemo(() => mergeBooks(rawBooks), [rawBooks, inventory, mergeBooks]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlQuery = params.get('q') || '';
    const urlCategory = params.get('categoria') || 'all';
    setQuery(urlQuery);
    setCategory(urlCategory);
    loadBooks(urlQuery, urlCategory);
  }, [location.search]);

  async function loadBooks(searchQuery, searchCategory) {
    setLoading(true);
    setError(null);
    try {
      const data = await searchBooks(searchQuery, searchCategory);
      setRawBooks(data);
    } catch {
      setError('Erro ao carregar o catálogo. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(searchQuery) {
    setSearching(true);
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (category !== 'all') params.set('categoria', category);
    navigate(`/catalogo?${params.toString()}`);
    setSearching(false);
  }

  function handleCategoryChange(event) {
    const newCategory = event.target.value;
    setCategory(newCategory);
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (newCategory !== 'all') params.set('categoria', newCategory);
    navigate(`/catalogo?${params.toString()}`);
  }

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
    <div className="catalog page-container">
      <AlertDisplay />

      <h1 className="page-title">Catálogo de Livros</h1>
      <p className="page-subtitle">
        Busque por título, autor ou explore por categoria
        {location.search && (
          <span className="catalog__url-hint">
            {' '}
            — filtros ativos na URL
          </span>
        )}
      </p>

      <div className="catalog__filters">
        <SearchField
          placeholder="Buscar livros..."
          onSearch={handleSearch}
          initialValue={query}
          loading={searching}
        />

        <div className="catalog__category">
          <label htmlFor="category-filter">Categoria:</label>
          <Tooltip text="Filtrar livros por gênero literário">
            <select
              id="category-filter"
              value={category}
              onChange={handleCategoryChange}
              className="catalog__select"
            >
              <option value="all">Todas</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </Tooltip>
        </div>
      </div>

      {loading && <LoadingSpinner message="Carregando catálogo..." />}

      {error && (
        <div className="empty-state">
          <div className="empty-state__icon">⚠️</div>
          <p className="empty-state__title">Erro ao carregar dados</p>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && books.length === 0 && (
        <div className="empty-state">
          <div className="empty-state__icon">🔍</div>
          <p className="empty-state__title">Nenhum item encontrado</p>
          <p>
            Não encontramos livros para &quot;{query || 'sua busca'}&quot;
            {category !== 'all' && ` na categoria ${category}`}.
          </p>
        </div>
      )}

      {!loading && !error && books.length > 0 && (
        <>
          <p className="catalog__count">
            {books.length} {books.length === 1 ? 'livro encontrado' : 'livros encontrados'}
          </p>
          <div className="catalog__grid">
            {books.map((book) => (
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
    </div>
  );
}
