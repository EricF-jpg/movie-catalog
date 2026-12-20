import { useMemo, useState } from 'react';
import { MovieCard } from '../components/MovieCard';
import { useDebounce } from '../hooks/useDebounce';
import { useMovies } from '../hooks/useMovies';

export function CatalogPage() {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('Все жанры');
  const debouncedSearch = useDebounce(search, 300);
  const { data: movies, isLoading, isError, error, refetch } = useMovies();

  const genres = useMemo(
    () => ['Все жанры', ...new Set((movies ?? []).flatMap((movie) => movie.genres))].sort((a, b) =>
      a === 'Все жанры' ? -1 : b === 'Все жанры' ? 1 : a.localeCompare(b, 'ru')),
    [movies],
  );

  const filteredMovies = useMemo(() => (movies ?? []).filter((movie) => {
    const matchesSearch = movie.title.toLocaleLowerCase('ru').includes(debouncedSearch.toLocaleLowerCase('ru'));
    const matchesGenre = genre === 'Все жанры' || movie.genres.includes(genre);
    return matchesSearch && matchesGenre;
  }), [movies, debouncedSearch, genre]);

  return (
    <section>
      <div className="page-heading">
        <div><p className="eyebrow">СМОТРИ. ВЫБИРАЙ. НАСЛАЖДАЙСЯ.</p><h1>Каталог фильмов</h1></div>
        <p className="muted">{movies?.length ?? 0} фильмов в коллекции</p>
      </div>
      <div className="filters">
        <label className="search-field">
          <span>⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Найти фильм по названию..." />
        </label>
        <label className="select-field">
          <span className="sr-only">Фильтр по жанру</span>
          <select value={genre} onChange={(event) => setGenre(event.target.value)}>
            {genres.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>

      {isLoading && <div className="state-message"><span className="spinner" />Загружаем фильмы...</div>}
      {isError && (
        <div className="state-message state-message--error">
          <p>Не удалось загрузить каталог: {error instanceof Error ? error.message : 'неизвестная ошибка'}</p>
          <button className="button" onClick={() => void refetch()}>Повторить</button>
        </div>
      )}
      {!isLoading && !isError && filteredMovies.length === 0 && (
        <div className="empty-state"><div className="empty-state__icon">⌕</div><h2>Ничего не найдено</h2><p>Попробуйте изменить поисковый запрос или жанр.</p></div>
      )}
      {!isLoading && !isError && filteredMovies.length > 0 && (
        <div className="movie-grid">{filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div>
      )}
    </section>
  );
}
