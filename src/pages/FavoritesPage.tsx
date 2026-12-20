import { Link } from 'react-router-dom';
import { MovieCard } from '../components/MovieCard';
import { useMovies } from '../hooks/useMovies';
import { useAppStore } from '../store/useAppStore';

export function FavoritesPage() {
  const favoriteIds = useAppStore((state) => state.favorites);
  const clearFavorites = useAppStore((state) => state.clearFavorites);
  const removeFavorite = useAppStore((state) => state.removeFavorite);
  const { data: movies, isLoading, isError } = useMovies();
  const favoriteMovies = (movies ?? []).filter((movie) => favoriteIds.includes(movie.id));

  return (
    <section>
      <div className="page-heading">
        <div><p className="eyebrow">ВАША ЛИЧНАЯ КОЛЛЕКЦИЯ</p><h1>Избранное</h1></div>
        {favoriteMovies.length > 0 && <button className="button button--ghost" onClick={clearFavorites}>Очистить всё</button>}
      </div>
      {isLoading && <div className="state-message"><span className="spinner" />Загружаем избранное...</div>}
      {isError && <div className="state-message state-message--error">Не удалось загрузить избранное. Попробуйте обновить страницу.</div>}
      {!isLoading && !isError && favoriteMovies.length === 0 && (
        <div className="empty-state"><div className="empty-state__icon">♡</div><h2>Пока здесь пусто</h2><p>Добавляйте фильмы, которые хотите посмотреть.</p><Link className="button" to="/movies">Перейти в каталог</Link></div>
      )}
      {!isLoading && !isError && favoriteMovies.length > 0 && (
        <div className="movie-grid">{favoriteMovies.map((movie) =>
          <MovieCard key={movie.id} movie={movie} onRemove={removeFavorite} />)}</div>
      )}
    </section>
  );
}
