"use client";
import { Times } from "./Times";
import {
  useState,
  useSyncExternalStore,
  MouseEvent,
  createContext,
  useContext,
} from "react";
import { Booking } from "./Booking";
import { Seats } from "./Seats";
import { ticketContext } from "./context";
import { eventNames } from "process";

export interface ticketInfo {
  seatId: string;
  price: number;
  active: boolean;
}

type Props = {
  movie: Movie;
};

type Day = {
  month: string;
  day: number;
  weekday: string;
};

const subscribeToToday = () => () => {};

const getToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ulaanbaatar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const getServerToday = () => "";

const getDays = (today: string): Day[] =>
  Array.from({ length: 7 }, (_, index) => {
    const date = new Date(`${today}T00:00:00.000Z`);
    date.setUTCDate(date.getUTCDate() + index);

    return {
      month: date.toLocaleString("en-US", {
        month: "short",
        timeZone: "UTC",
      }),
      day: date.getUTCDate(),
      weekday: date.toLocaleString("en-US", {
        weekday: "short",
        timeZone: "UTC",
      }),
    };
  });

export const MoviesCheckout = ({ movie }: Props) => {
  const [clicked, setClicked] = useState("0");
  const [date, setDate] = useState("Choose date");
  const [selected, setSelected] = useState<ticketInfo>(
    // {seatId: "",
    // price: 0,}
  );
  const [activeStatus, setActiveStatus] = useState(false)
  const [selectedSeats, setSelectedSeats] = useState<ticketInfo[]>([])

  const handleSelect = (event: MouseEvent<HTMLButtonElement>) => {
    setActiveStatus((current) => !current)
    const seat = {
      seatId: event.currentTarget.id,
      price: Number(event.currentTarget.value),
      active: activeStatus
    };

    setSelected(seat);
    setSelectedSeats((current) => [...current, seat]);
  };
  const finalSeats = selectedSeats.filter((current) => current.active)

  console.log(finalSeats)
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setClicked(event.currentTarget.id);
    setDate(event.currentTarget.value);
  };

  const today = useSyncExternalStore(
    subscribeToToday,
    getToday,
    getServerToday,
  );
  const days = today ? getDays(today) : [];

  return (
    <ticketContext.Provider value={finalSeats}>
      <div className="py-12 px-4">
        <div className="flex justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-[#1717171A] dark:bg-[#E5E5E51A] text-xs font-semibold">
              01
            </div>
            <div className="text-xl font-semibold">Pick your moment</div>
          </div>
          <div className="text-xs font-normal">Asia/Ulaanbaatar</div>
        </div>
        <Times
          onClick={handleClick}
          clicked={clicked}
          movie={movie}
          days={days}
        />
        <div className="flex justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-[#1717171A] dark:bg-[#E5E5E51A] text-xs font-semibold">
              02
            </div>
            <div className="text-xl font-semibold">Find your favorite seat</div>
          </div>
          <div className="text-xs font-normal">{`Hall ${movie.hall}`}</div>
        </div>
        <div className="flex">
          <Seats hall={movie.hall} onSelect={handleSelect} selectedSeats={finalSeats} />
          <Booking selectedseats={finalSeats} date={date} />
        </div>
      </div>
    </ticketContext.Provider>
  );
};
