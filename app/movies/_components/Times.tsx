"use client";
import { MouseEvent } from "react";
import { randomUUID } from "crypto";

type Props = {
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  onTimeClick: (event: MouseEvent<HTMLButtonElement>) => void;
  clicked: string;
  movie: Movie;
  days: {
    month: string;
    day: number;
    weekday: string;
  }[];
};

export const Times = ({
  onClick,
  clicked,
  movie,
  days,
  onTimeClick,
}: Props) => {
  return (
    <div className="flex gap-2 h-35 overflow-x-auto relative mb-12">
      {days.map((day, index) => (
        <div key={index}>
          <button
            id={`${index}`}
            onClick={onClick}
            className={`shrink-0 w-24 h-16 rounded-2xl border flex flex-col justify-center items-center ${clicked === `${index}` ? "bg-black dark:bg-white text-white dark:text-black" : ""}`}
          >
            <div className="text-xs font-medium">
              {index === 0
                ? "TODAY"
                : index === 1
                  ? "TOMORROW"
                  : day.weekday.toUpperCase()}
            </div>
            <div className="text-sm font-medium">{`${day.month} ${day.day}`}</div>
          </button>
          <button
            onClick={onTimeClick}
            disabled={index === 0}
            value={`${day.weekday}, ${day.month} ${day.day}, 2026 · ${movie.time} · Hall ${movie.hall}`}
            id={`${day.weekday}, ${day.month} ${day.day}`}
            className={`py-3.5 px-4.5 border bg-[#1717171A] dark:bg-[#E5E5E51A] rounded-xl border-[#171717] dark:border-[#E5E5E5] flex justify-center items-center text-sm font-medium absolute left-0 bottom-0 disabled:opacity-60  ${clicked === `${index}` ? "block" : "hidden"}`}
          >
            {index === 0 ? `${movie.time} Started` : movie.time}
          </button>
        </div>
      ))}
    </div>
  );
};
