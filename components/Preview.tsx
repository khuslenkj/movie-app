import { Armchair, ArrowRight, CalendarDays } from "lucide-react";
import Link from "next/link";

type Props = {
  movies: Movie[]
  genres: string[]
}

export const Preview = ({movies, genres}: Props) => {
  return (
    <div className="relative pl-6 md:pl-12 xl:pl-16 w-full pt-14 md:pt-31 h-auto rounded-0 md:rounded-3xl overflow-hidden ">
      <div className="relative z-10">
        <div className="ml-10 text-xs text-[#F5F5F4] font-semibold mb-6">
          FEATURED STREAMING
        </div>
        <div className="text-5xl md:text-7xl font-black text-white pb-5 ">
          {movies[0].title}
        </div>
        <div className="flex gap-3 items-center pb-5">
          <div>
            <div></div>
            <div className="p-3 border-r border-[#52525C] text-sm text-white font-semibold leading-0 ">
              {movies[0].vote_average.toFixed(1)}
            </div>
          </div>
          <div className="text-sm text-[#D4D4D8] font-normal ">
            {genres.join(" · ")}
          </div>
        </div>
        <div className="w-87.5 md:w-lg text-sm text-[#D4D4D8] font-normal pb-8">
          {movies[0].overview}
        </div>
        <div className="flex gap-3 mb-12 md:mb-16">
          <Link href={`/movies/${movies[0].id}`} className="flex items-center py-4 px-7.5 transition-colors ease-linear duration-100 hover:bg-[#490d0e] bg-[#82181A] border border-black gap-1.5 rounded-xl ">
            <Armchair size={16} color="white" />
            <span className="text-sm text-white font-medium ">Get tickets</span>
            <ArrowRight size={16} color="white" />
          </Link>
          <a href="#now-showing" className="flex items-center py-4 px-2.5 bg-transparent border border-[#FFFFFF33] gap-1.5 rounded-xl cursor-pointer ">
            <CalendarDays size={16} color="white" />
            <span className="text-sm text-white font-medium ">
              Browse lineup
            </span>
          </a>
        </div>
      </div>
      <div className="absolute z-5 bg-black opacity-40 w-full h-full inset-0"></div>
      <div className="absolute inset-0 z-0">
        <img
          src={`https://image.tmdb.org/t/p/original${movies[0].backdrop_path}`}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
};
