"use client";
import { Times } from "./Times";
import {
  useState,
  useSyncExternalStore,
  MouseEvent,
  createContext,
  useContext,
  useEffect,
  useRef,
  ChangeEvent,
} from "react";
import { useRouter } from "next/navigation";
import { Booking } from "./Booking";
import { Seats } from "./Seats";
import { ticketContext } from "./context";
import { eventNames } from "process";
import { NotAvailable } from "./NotAvailable";
import { MobileBooking } from "./MobileBooking";
import { BookingData, saveSeats, saveTickets } from "@/libs/cloud-storage";
import { useQueries, useQuery } from "@tanstack/react-query";
import { Forum } from "./Forum";
import { ForumSchema, ForumType } from "./ForumSchema";
import {
  Control,
  useController,
  useForm,
  UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export interface ticketInfo {
  seatId: string;
  price: number;
  active: boolean;
}

type Props = {
  movie: Movie;
};

const defaults = {
  username: "",
  phoneNumber: "",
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
  const { push } = useRouter();
  const today = useSyncExternalStore(
    subscribeToToday,
    getToday,
    getServerToday,
  );
  const days = today ? getDays(today) : [];
  const [date, setDate] = useState(
    `${days[0]?.weekday}, ${days[0]?.month} ${days[0]?.day}, 2026 · ${movie.time} · Hall ${movie.hall}`,
  );
  const [bookingDate, setBookingDate] = useState(
    `${days[0]?.weekday}, ${days[0]?.month} ${days[0]?.day}`,
  );
  const [activeStatus, setActiveStatus] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<ticketInfo[]>([]);
  const [isAvailabe, setIsAvailable] = useState(false);
  const [forumHidden, setForumHidden] = useState(true);
  const [userInfo, setUserInfo] = useState({});

  const forum = useForm<ForumType>({
    resolver: zodResolver(ForumSchema),
    mode: "onChange",
    defaultValues: defaults,
  });

  const path = `seats/${movie.id}-${bookingDate}-${movie.time}.json`;

  const { data } = useQuery({
    queryKey: ["getseats", path],
    queryFn: () => fetchFile(path),
  });
  const allbookedSeats = data;

  const handleSelect = (event: MouseEvent<HTMLButtonElement>) => {
    const seatId = event.currentTarget.id;
    const price = Number(event.currentTarget.value);

    setSelectedSeats((current) =>
      current.some((seat) => seat.seatId === seatId)
        ? current.filter((seat) => seat.seatId !== seatId)
        : [...current, { seatId, price, active: true }],
    );
  };
  const handleForumHide = () => {
    setForumHidden(true);
  };
  const handleContinueForum = (event: React.MouseEvent<HTMLButtonElement>) => {
    setForumHidden(false);
    event.currentTarget.blur();
  };
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = await forum.trigger(["username", "phoneNumber"], {
      shouldFocus: true,
    });
    if (!valid) return;

    await saveSeats({

      id: movie.id,
      bookedSeats: !allbookedSeats
        ? selectedSeats.map((seat) => seat.seatId)
        : [
            ...allbookedSeats.bookedSeats,
            ...selectedSeats.map((seat) => seat.seatId),
          ],
      date: bookingDate,
      time: movie.time,
    });

    const ticketId = crypto.randomUUID();

    await saveTickets({
      name: forum.getValues().username,
      phoneNumber: forum.getValues().phoneNumber,
      bookedSeats: selectedSeats.map((seat) => seat.seatId),
      id: movie.id,
      date: bookingDate,
      time: movie.time,
      ticketid: ticketId,
      price: `${selectedSeats.reduce((sum, seat) => sum + seat.price, 0)}`
    });

    push(`/ticket/${ticketId}`);

    setSelectedSeats([]);
    setForumHidden(true);
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setClicked(event.currentTarget.id);
    setSelectedSeats([]);
    setIsAvailable(false);
  };
  const handleTimeClick = (event: MouseEvent<HTMLButtonElement>) => {
    setDate(event.currentTarget.value);
    setIsAvailable(true);
    setBookingDate(event.currentTarget.id);
  };

  return (
    <ticketContext.Provider value={selectedSeats}>
      <div className="py-12 px-4 relative w-full">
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
                bookedSeats={allbookedSeats}
              />
            ) : (
              <NotAvailable />
            )}
          </div>
          <div className="hidden xl:block">
            <Booking
              date={date}
              isAvailable={isAvailabe}
              onSubmit={handleContinueForum}
            />
          </div>
        </div>
        <MobileBooking
          date={date}
          isAvailabe={isAvailabe}
          handleContinueForum={handleContinueForum}
        />
        <Forum
          movie={movie}
          date={bookingDate}
          selectedSeats={selectedSeats}
          onSubmit={handleSubmit}
          ForumHide={handleForumHide}
          hidden={forumHidden}
          forum={forum}
        />
      </div>
    </ticketContext.Provider>
  );
};
