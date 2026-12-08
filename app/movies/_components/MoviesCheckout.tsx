"use client";
import { Times } from "./Times";
import {
  useState,
  useSyncExternalStore,
  MouseEvent,
  createContext,
  useContext,
  useEffect,
} from "react";
import { Booking } from "./Booking";
import { Seats } from "./Seats";
import { ticketContext } from "./context";
import { eventNames } from "process";
import { NotAvailable } from "./NotAvailable";
import { MobileBooking } from "./MobileBooking";
import { BookingData, saveSeats } from "@/libs/cloud-storage";
import { useQuery } from "@tanstack/react-query";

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

async function fetchFile(path: string): Promise<BookingData> {
  const res = await fetch(`/api/file?path=${encodeURIComponent(path)}`);
  if (res.status === 404) throw new Error("not-found");
  if (!res.ok) throw new Error(`Failed (${res.status})`);
  return res.json();
}

export const MoviesCheckout = ({ movie }: Props) => {
  const [clicked, setClicked] = useState("0");
  const today = useSyncExternalStore(
    subscribeToToday,
    getToday,
    getServerToday,
  );
  const days = today ? getDays(today) : [];
  const [date, setDate] = useState(
    `${days[0]?.weekday}, ${days[0]?.month} ${days[0]?.day}, 2026 · ${movie.time} · Hall ${movie.hall}`,
  );
  const [bookingDate, setBookingDate] = useState(`${days[0]?.weekday}, ${days[0]?.month} ${days[0]?.day}`)
  const [activeStatus, setActiveStatus] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<ticketInfo[]>([]);
  const [isAvailabe, setIsAvailable] = useState(false);

  const path = `seats/${movie.id}-${bookingDate}-${movie.time}.json`;

  const { data } = useQuery({
    queryKey: ["getseats", path],
    queryFn: () => fetchFile(path),
  });
  const bookedSeats = data;

  const handleSelect = (event: MouseEvent<HTMLButtonElement>) => {
    const seatId = event.currentTarget.id;
    const price = Number(event.currentTarget.value);

    setSelectedSeats((current) =>
      current.some((seat) => seat.seatId === seatId)
        ? current.filter((seat) => seat.seatId !== seatId)
        : [...current, { seatId, price, active: true }],
    );
  };
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    await saveSeats({
      id: movie.id,
      bookedSeats: selectedSeats.map((seat) => seat.seatId),
      date: bookingDate,
      time: movie.time,
    });
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setClicked(event.currentTarget.id);
    setSelectedSeats([]);
    setIsAvailable(false);
  };
  const handleTimeClick = (event: MouseEvent<HTMLButtonElement>) => {
    setDate(event.currentTarget.value);
    setIsAvailable(true);
    setBookingDate(event.currentTarget.id)
  };

  return (
    <ticketContext.Provider value={selectedSeats}>
      <div className="py-12 px-4 relative">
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
          onTimeClick={handleTimeClick}
          clicked={clicked}
          movie={movie}
          days={days}
        />
        <div className="flex gap-8 relative overflow-x-auto">
          <div className="shrink">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-[#1717171A] dark:bg-[#E5E5E51A] text-xs font-semibold">
                  02
                </div>
                <div className="text-xl font-semibold">
                  Find your favorite seat
                </div>
              </div>
              <div className="text-xs font-normal">{`Hall ${movie.hall}`}</div>
            </div>
            {isAvailabe ? (
              <Seats
                hall={movie.hall}
                onSelect={handleSelect}
                bookedSeats={bookedSeats}
              />
            ) : (
              <NotAvailable />
            )}
          </div>

          <Booking
            date={date}
            isAvailable={isAvailabe}
            onSubmit={handleSubmit}
          />
        </div>
        <MobileBooking />
      </div>
    </ticketContext.Provider>
  );
};
