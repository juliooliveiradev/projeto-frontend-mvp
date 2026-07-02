import { useState } from 'react';
import Button from '../Button/Button';
import './SearchField.css';

export default function SearchField({
  placeholder = 'Buscar...',
  onSearch,
  initialValue = '',
  loading = false,
}) {
  const [query, setQuery] = useState(initialValue);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch?.(query);
  }

  function handleClear() {
    setQuery('');
    onSearch?.('');
  }

  return (
    <form className="search-field" onSubmit={handleSubmit} role="search">
      <div className="search-field__wrapper">
        <span className="search-field__icon" aria-hidden="true">
          🔍
        </span>
        <input
          type="search"
          className="search-field__input"
          placeholder={placeholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Campo de busca"
        />
        {query && (
          <button
            type="button"
            className="search-field__clear"
            onClick={handleClear}
            aria-label="Limpar busca"
          >
            ✕
          </button>
        )}
      </div>
      <Button type="submit" loading={loading} size="md">
        Buscar
      </Button>
    </form>
  );
}
