import React from "react";
import { Clock, Star } from "lucide-react";
import Link from "next/link";
import { GENRES } from "@/constants/hall";

type Props = {
  movie: Movie;
};

export const MovieCard = ({ movie }: Props) => {
  return (
    <Link href={`/movies/${movie.id}`} className="bg-white dark:bg-[#171717] w-full h-auto rounded-2xl border border-[#D6D3D1] dark:border-[#525252] ">
      <div className="rounded-2xl overflow-hidden relative">
        <div className="absolute left-3 top-4 border border-[#FFFFFF33] rounded-xl py-1 px-2.5 text-xs font-semibold text-white ">
          {`HALL ${movie.hall}`}
        </div>
        <div className="flex items-center absolute left-5 bottom-4 gap-1">
          <button className="size-3 bg-white bg-clip-text ">
            <Star size={10} className="text-white bg-white bg-clip-text" />
          </button>
          <div className="text-xs font-normal text-white ">
            {movie.vote_average.toFixed(1)}
          </div>
        </div>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
      </div>
      <div className="w-full h-full px-3">
        <div className="mt-4 mb-1.5 text-base font-semibold text-black dark:text-white ">
          {movie.title}
        </div>
        <div className="mb-3 text-xs font-normal text-[#737373] dark:text-[#A1A1A1] ">
          {movie.genre_ids.map((id) => GENRES[id]).join(" · ")}
        </div>
        <div className="flex items-center mb-4.5 gap-1.5">
          <Clock size={12} className="text-[#737373] dark:text-[#A1A1A1] " />
          <div className="text-xs font-normal text-[#737373] dark:text-[#A1A1A1]">
            {`Daily · ${movie.time}`}
          </div>
        </div>
      </div>
    </Link>
  );
};
