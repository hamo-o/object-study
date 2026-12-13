import { Movie } from "../../domain/Movie";
import { MovieDAO } from "../MovieDAO";
import { InMemoryDAO } from "./InMemoryDAO";

export class MovieMemoryDAO extends InMemoryDAO<Movie> implements MovieDAO {
  selectMovie(movieId: number): Movie | null {
    return this.findOne((movie) => movie.getId() === movieId);
  }
}
