"use client";
import React from "react";
import { useState } from "react";
import { SearchInput } from "./SearchInput";
import { SlidersHorizontal } from "lucide-react";
import { MovieCard } from "./MovieCard";
import { MouseEvent, ChangeEvent } from "react";
import { Preview } from "./Preview";

type Props = {
  movies: Movie[];
  genres: string[]
};
const RoomNumbers = [
  "All halls",
  "Hall A",
  "Hall B",
  "Hall C",
  "Hall D",
  "Hall E",
];

export const MainMovies = ({ movies, genres }: Props) => {
  const [HallNumber, setHallNumber] = useState("All halls");
  const [search, setSearch] = useState("")
  const handleChange = (event: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    setSearch(event.target.value)
  }
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setHallNumber(event.currentTarget.id);
  };
  const filtered = movies.filter(
    (movie) =>
      HallNumber === "All halls" || `Hall ${movie.hall}` === HallNumber,
  );
  const Searched = filtered.filter((movie) => search === "" || movie.title.toLowerCase().includes(search.toLowerCase()))
  return (
    <div className="mb-22">
      <Preview movies={movies} genres={genres} />
      <div className="py-12 px-5 md:px-8">
        <SearchInput length={Searched.length} filtered={filtered} onChange={handleChange} searchValue={search}/>
        <div className="flex flex-wrap gap-2 items-center my-8">
          <SlidersHorizontal
            className="mr-2 text-[#737373] dark:text-[#A1A1A1] "
            size={16}
          />
          {RoomNumbers.map((rooms) => (
            <button
              onClick={handleClick}
              id={rooms}
              key={rooms}
              className={`px-2.5 py-1.5 rounded-2xl text-xs font-medium ${HallNumber === rooms ? 'bg-black dark:bg-[#E5E5E5] text-white dark:text-black ' : ' border border-[#D6D3D1] dark:border-[#525252] text-black dark:text-white'}`}
            >
              {rooms}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {Searched.map((movie) => (
            <MovieCard movie={movie} key={movie.id}/>
          ))}
        </div>
      </div>
    </div>
  );
};
