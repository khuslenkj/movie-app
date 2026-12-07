export const HALLS = {
  A: {
    rows: 8,
    columns: 12,
    aislesAfter: [6],
    removed: [],
    vipRows: ["G", "H"],
  },
  B: {
    rows: 10,
    columns: 14,
    aislesAfter: [4, 10],
    removed: ["A1", "A2", "A13", "A14", "B1", "B14"],
    vipRows: ["E", "F"],
  },
  C: {
    rows: 6,
    columns: 10,
    aislesAfter: [],
    removed: [],
    vipRows: ["A", "F"],
  },
  D: {
    rows: 8,
    columns: 10,
    aislesAfter: [5],
    removed: [],
    vipRows: ["G", "H"],
  },
  E: {
    rows: 7,
    columns: 12,
    aislesAfter: [6],
    removed: [],
    vipRows: ["F", "G"],
  },
} satisfies Record<string, Hall>;

export type HallId = keyof typeof HALLS;

export const hallIds = Object.keys(HALLS) as HallId[];

export const SHOWTIMES = ["10:00", "13:00", "16:00", "19:00"];

export const GENRES: Record<number, string> = {
  28: "Action",
  80: "Crime",
  18: "Drama",
  35: "Comedy",
  27: "Horror",
  10752: "War",
  14: "Fantasy",
  36: "History",
  878: "Sci-Fi",
  37: "Western",
  10402: "Music",
  53: "Thriller",
  12: "Adventure",
  16: "Animation",
  10751: "Family",
  9648: "Mystery",
  10749: "Romance",
  99: "Documentary",
  10770: "TV Movie",
};
 