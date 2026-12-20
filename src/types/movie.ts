export interface Movie {
  id: number;
  title: string;
  year: number;
  genres: string[];
  rating: number;
  description: string;
  poster: string;
}

export interface MovieFilters {
  search: string;
  genre: string;
}
