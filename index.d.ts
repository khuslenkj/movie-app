import {z} from "zod"

declare global {
    type ForumTypes = any


type Hall = {
  rows: number;
  columns: number;
  removed: string[];
  vipRows: string[];
  aislesAfter: number[];
};

type Movie = {
  id: number;
  backdrop_path: string;
  original_title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  title: string;
  vote_average: number;
  genre_ids: number[];
  time: string;
  hall: "A" | "B" | "E" | "C" | "D";
};

type MovieDetails = {
  release_date: string;
  runtime: number | null;
  genres: {
    id: number;
    name: string;
  }[];
  credits: {
    cast: {
      name: string;
    }[];
  };
  videos: {
    results: {
      key: string;
      name: string;
    }[];
  };
};
}