import Image from "next/image";
import { getNowPlayingMovies, requestMovieDetailsData } from "@/libs/tmdb";
import { MainMovies } from "@/components/MainMovies";

const Home = async () => {
  const movies = await getNowPlayingMovies();
  const moviesDetails = await requestMovieDetailsData(movies[0].id);
  return <MainMovies movies={movies} genres={moviesDetails.genres.map((genre) => genre.name)}/>;
};

export default Home;
