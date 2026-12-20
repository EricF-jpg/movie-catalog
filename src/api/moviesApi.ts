import { movies } from '../data/movies';
import type { Movie } from '../types/movie';

const MOCK_DELAY = 650;

function wait(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));
}

export async function getMovies(): Promise<Movie[]> {
  await wait();
  return [...movies];
}

export async function getMovieById(id: number): Promise<Movie | undefined> {
  await wait();
  const movie = movies.find((item) => item.id === id);
  if (!movie) throw new Error('Фильм не найден');
  return movie;
}
