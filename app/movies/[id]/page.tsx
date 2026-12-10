import { getNowPlayingMovies, requestMovieDetailsData } from "@/libs/tmdb";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MoviePagePreview } from "@/app/movies/_components/MoviePagePreview";
import { MoviesCheckout } from "../_components/MoviesCheckout";
import { put } from "@vercel/blob";
import { useQuery } from "@tanstack/react-query";

export const instant = false

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export const generateStaticParams = async () => {
  const movies = await getNowPlayingMovies();
  return movies.map((movie) => ({ id: String(movie.id) }));
};

export async function generateMetadata({
  params,
}: PageProps<"/movies/[id]">): Promise<Metadata> {
  const { id } = await params;
  const movies = await getNowPlayingMovies();

  const movie = movies.find((movie) => movie.id === Number(id));
  if (!id) notFound();

  return {
    title: movie?.title,
    description: movie?.overview,
    openGraph: {
      type: "article",
      siteName: "Box office",
      title: movie?.title,
      description: movie?.overview,
      images: [
        {
          url: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
          alt: movie?.title,
        },
      ],
    },
  };
}

const MoviesPage = async ({ params }: MoviePageProps) => {
  const { id } = await params;
  const movies = await getNowPlayingMovies();
  const movie = movies.find((movie) => movie.id === Number(id));

  if (!movie) notFound();


  const moviesDetails = await requestMovieDetailsData(movie.id);
  const trailer = moviesDetails.videos.results.find(
    (video) => video.name === "Official Trailer",
  );
  const trailerKey = trailer
    ? trailer.key
    : moviesDetails.videos.results[0]?.key;
    console.log(trailerKey)

  return (
    <div>
      <MoviePagePreview
        movie={movie}
        runtime={moviesDetails.runtime}
        genres={moviesDetails.genres.map((genre) => genre.name)}
        cast={moviesDetails.credits.cast.slice(0, 5).map((cast) => cast.name)}
        trailerKey={trailerKey}
      />
      <MoviesCheckout movie={movie} />
    </div>
  );
};

export default MoviesPage;
