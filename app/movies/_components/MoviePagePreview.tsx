"use client";
import { Clock, CalendarDays, ArrowLeft, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type Props = {
  movie: Movie;
  runtime: number | null;
  genres: string[];
  cast: string[];
  trailerKey: string;
};

export const MoviePagePreview = ({
  movie,
  runtime,
  genres,
  cast,
  trailerKey,
}: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleOpen = () => {
    setIsOpen(true);
  };
  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="relative pl-5 md:pl-8 xl:pl-16 w-full pt-[89.5px] pb-10 h-auto rounded-0 md:rounded-3xl overflow-hidden ">
      <Link
        href="/"
        className="relative z-10 mb-6 flex w-fit items-center gap-1.5 text-sm text-[#D4D4D8] hover:text-white"
      >
        <ArrowLeft size={14} />
        Back to movies
      </Link>
      <div className="flex items-end gap-10">
        <div className="w-44 h-66 rounded-xl z-10 overflow-hidden hidden md:block">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt=""
            className="object-cover"
          />
        </div>
        <div className="relative z-10">
          <div className="ml-10 text-xs text-[#F5F5F4] font-semibold mb-6">
            FEATURED STREAMING
          </div>
          <div className="text-5xl md:text-7xl font-black text-white pb-5 ">
            {movie.title}
          </div>
          <div className="flex gap-3 items-center pb-5">
            <div>
              <div className="p-3 border-r border-[#52525C] text-sm text-white font-semibold leading-0 ">
                {movie.vote_average.toFixed(1)}
              </div>
            </div>
            <div className="flex items-center ">
              <Clock size={14} color="#D4D4D8" />
              <div className="p-3 border-r border-[#52525C] text-xs text-[#D4D4D8] font-normal leading-0 flex">
                <div>{runtime}</div>
                <div>min</div>
              </div>
            </div>
            <div className="text-sm text-[#D4D4D8] font-normal ">
              {genres.join(" · ")}
            </div>
          </div>
          <div className="max-w-122 min-w-87.5 text-sm text-[#D4D4D8] font-normal pb-8">
            {movie.overview}
          </div>
          <div className="flex gap-1">
            <div className="text-xs font-semibold text-[#E4E4E7]">Starring</div>
            <div className="text-xs font-normal text-[#9F9FA9] ">
              {cast.join(" · ")}
            </div>
          </div>
          <div className="mt-4 mb-3">
            <button
              onClick={handleOpen}
              disabled={!trailerKey}
              className="py-2 px-2.5 border border-[#FFFFFF33] rounded-xl bg-[#FFFFFF0D] text-sm text-white font-medium flex gap-1.5
                 items-center disabled:opacity-50 "
            >
              <CalendarDays size={14} color="white" />
              <div>Watch trailer</div>
            </button>
          </div>
        </div>
      </div>
      <div className="absolute z-5 bg-black opacity-60 w-full h-full inset-0"></div>
      <div className="absolute inset-0 z-0">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      </div>
      <div
        className={`bg-background max-w-200 aspect-video fixed w-full h-auto transform-none top-1/2! left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 ${!isOpen ? "hidden" : ""}`}
      >
        <div className="p-6 h-auto space-y-3">
          <div className="flex justify-between items-end">
            <div>{`${movie.title} - Official Trailer`}</div>
            <button onClick={handleClose} className="text-4xl">
              <X />
            </button>
          </div>
          <div className="w-full h-auto rounded-lg">
            <iframe
              className="w-full aspect-video"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailerKey)}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};
