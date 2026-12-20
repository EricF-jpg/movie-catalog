import { Link, useParams } from 'react-router-dom';
import { useMovie } from '../hooks/useMovies';
import { useAppStore } from '../store/useAppStore';

export function MoviePage() {
  const { id } = useParams();
  const movieId = Number(id);
  const validId = Number.isInteger(movieId) && movieId > 0;
  const { data: movie, isLoading, isError } = useMovie(validId ? movieId : -1);
  const isFavorite = useAppStore((state) => state.favorites.includes(movieId));
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);

  if (!validId) return <div className="empty-state"><h2>Фильм не найден</h2><Link to="/movies">Вернуться в каталог</Link></div>;
  if (isLoading) return <div className="state-message"><span className="spinner" />Загружаем фильм...</div>;
  if (isError) return <div className="state-message state-message--error">Не удалось загрузить информацию о фильме.</div>;
  if (!movie) return <div className="empty-state"><h2>Фильм не найден</h2><Link to="/movies">Вернуться в каталог</Link></div>;

  return (
    <section>
      <Link to="/movies" className="back-link">← Назад к каталогу</Link>
      <div className="movie-detail">
        <img className="movie-detail__poster" src={movie.poster} alt={`Постер фильма «${movie.title}»`}
          onError={(event) => { event.currentTarget.src = 'https://placehold.co/500x750/202938/ffffff?text=Cinema'; }} />
        <div className="movie-detail__content">
          <p className="eyebrow">ИНФОРМАЦИЯ О ФИЛЬМЕ</p>
          <h1>{movie.title}</h1>
          <div className="detail-meta"><span>{movie.year}</span><span>★ {movie.rating.toFixed(1)}</span></div>
          <div className="tag-list">{movie.genres.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
          <h2>Описание</h2>
          <p className="description">{movie.description}</p>
          <button className={isFavorite ? 'button button--favorite button--large' : 'button button--large'}
            onClick={() => toggleFavorite(movie.id)}>
            {isFavorite ? '♥ Удалить из избранного' : '♡ Добавить в избранное'}
          </button>
        </div>
      </div>
    </section>
  );
}
