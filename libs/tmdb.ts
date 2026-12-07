import { cache } from "react";
import { hallIds, HALLS, SHOWTIMES } from "@/constants/hall";
import Error, { ErrorProps } from "next/error";

export const requestMovieData = async <RandomType>(): Promise<RandomType> => {
  try {
    const apiKey = process.env.TMDB_API_KEY;
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}`,
      { next: { revalidate: 3600 } },
    );

    const result = await response.json();

    return result;
  } catch (error) {
    throw new Error(error);
  }
};

export const requestMovieDetailsData = async (
  movieId: number,
): Promise<MovieDetails> => {
  try {
    const apiToken = process.env.TMDB_API_TOKEN;
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?language=en-US&append_to_response=videos,credits`,
      {
        next: { revalidate: 3600 },
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${apiToken}`,
        },
      },
    );

    const result = await response.json();

    return result;
  } catch (error) {
    throw new Error(error);
  }
};

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>();
  return movies.results.map((movie, index) => ({
    ...movie,
    ...getSlot(index),
  }));
});
