import { useQuery } from '@tanstack/react-query';
import { getMovies, getMovieById } from '../api/moviesApi';

export function useMovies() {
  return useQuery({
    queryKey: ['movies'],
    queryFn: getMovies,
  });
}

export function useMovie(movieId: number) {
  return useQuery({
    queryKey: ['movies', movieId],
    queryFn: () => getMovieById(movieId),
  });
}
