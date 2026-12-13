import { Movie } from "../domain/Movie";

export interface MovieDAO {
  selectMovie(movieId: number): Movie | null;

  insert(movie: Movie): void;
}
