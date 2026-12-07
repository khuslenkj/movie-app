// 'use server'
import { getNowPlayingMovies, requestMovieDetailsData } from "@/libs/tmdb";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MoviePagePreview } from "@/app/movies/_components/MoviePagePreview";
import { MoviesCheckout } from "../_components/MoviesCheckout";
import { put } from "@vercel/blob";

// type seatInfo = {
//   date: string;
//   time: string;
//   bookedSeats: string[];
//   id: number;
// };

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
// export const saveSeats = async (values: seatInfo) => {
//   const newData = {
//     ...values,
//     createdAt: new Date().toISOString(),
//   };
//   await put(
//     `seats/${newData.id}-${newData.date}-${newData.time}.json`,
//     JSON.stringify(newData),
//     {
//       access: "private",
//       allowOverwrite: true,
//       contentType: "application/json",
//     },
//   );
// };

const MoviesPage = async ({ params }: PageProps<"/movies/[id]">) => {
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
