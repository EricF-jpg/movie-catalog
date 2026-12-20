import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { useAppStore } from '../store/useAppStore';

interface MovieCardProps {
  movie: Movie;
  onRemove?: (id: number) => void;
}

export function MovieCard({ movie, onRemove }: MovieCardProps) {
  const isFavorite = useAppStore((state) => state.favorites.includes(movie.id));
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);

  return (
    <article className="movie-card">
      <Link to={`/movies/${movie.id}`} className="movie-card__poster-link" aria-label={`Открыть фильм ${movie.title}`}>
        <img className="movie-card__poster" src={movie.poster} alt={`Постер фильма «${movie.title}»`}
          onError={(event) => { event.currentTarget.src = 'https://placehold.co/500x750/202938/ffffff?text=Cinema'; }} />
      </Link>
      <div className="movie-card__body">
        <div className="movie-card__meta"><span>{movie.year}</span><span className="rating">★ {movie.rating.toFixed(1)}</span></div>
        <Link to={`/movies/${movie.id}`} className="movie-card__title">{movie.title}</Link>
        <p className="movie-card__genres">{movie.genres.join(' · ')}</p>
        <div className="movie-card__actions">
          <button className={isFavorite ? 'button button--favorite' : 'button button--outline'}
            onClick={() => onRemove ? onRemove(movie.id) : toggleFavorite(movie.id)}>
            {onRemove ? 'Удалить' : isFavorite ? '♥ В избранном' : '♡ В избранное'}
          </button>
        </div>
      </div>
    </article>
  );
}
