import { Armchair } from "lucide-react";
import { ticketInfo } from "./MoviesCheckout";
import { useContext } from "react";
import { ticketContext } from "./context";
import { stringify } from "querystring";

type Props = {
  selectedseats: ticketInfo[];
  date: string;
};

export const Booking = ({ selectedseats, date }: Props) => {
  const count = selectedseats.length
  const totalPrice = selectedseats.reduce((sum, seat) => sum + seat.price, 0)
  return (
    <div className="w-75 p-6 space-y-5 border border-neutral-200 dark:border-border rounded-2xl ">
      <div className="text-sm font-semibold flex items-center gap-2.5">
        <Armchair size={18} color="#FB2C36" />
        <div>Your selection</div>
      </div>
      <div className="text-sm font-normal text-[#737373] dark:text-[#A1A1A1] ">
        {date}
      </div>
      <div className="flex flex-wrap gap-2">
        {selectedseats.map((seat) => (
          <div key={seat.seatId} className="w-25 h-8.5 border border-[#82181A] rounded-md flex items-center justify-center text-xs font-normal">{`${seat.seatId} · ₮ ${seat.price}`}</div>
        ))}
      </div>
      <div className="h-12 border-t flex justify-between items-end">
        <div>{`${count} seats`}</div>
        <div>
          {`₮ ${totalPrice}`}
        </div>
      </div>
      <button className="w-full h-12 bg-black dark:bg-white text-sm font-medium text-white dark:text-black rounded-xl ">
        Continue
      </button>
      <div className="self-center text-xs font-normal text-[#737373] dark:text-[#A1A1A1] ">
        Seats are reserved when you confirm your booking.
      </div>
    </div>
  );
};
