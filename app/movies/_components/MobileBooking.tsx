import { MouseEvent, useContext, useState } from "react";
import { ticketContext } from "./context";
import { ArrowRight } from "lucide-react";
import { Booking } from "./Booking";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

type Props = {
  date: string;
  isAvailabe: boolean;
  handleContinueForum: (event: MouseEvent<HTMLButtonElement>) => void;
};

export const MobileBooking = ({
  date,
  isAvailabe,
  handleContinueForum,
}: Props) => {
  const selectedseats = useContext(ticketContext);
  const count = selectedseats.length;
  const totalPrice = selectedseats.reduce((sum, seat) => sum + seat.price, 0);
  const [bookingVisible, setBookingVisible] = useState(false);
  console.log(bookingVisible);
  return (
    <div className="bg-background w-full h-18 flex justify-between items-center px-10 absolute bottom-0 z-30 xl:hidden">
      <div className="space-y-0.5">
        <div>{`₮ ${totalPrice}`}</div>
        <div>{`${count} seats selected`}</div>
      </div>
      <Popover>
        <PopoverTrigger
          render={
            <button className="text-sm font-medium text-white dark:text-black bg-black dark:bg-white py-1.5 px-2.5 rounded-xl flex gap-1 items-center">
              <span>Review seats</span>
              <ArrowRight size={16} />
            </button>
          }
        />
        <PopoverContent onClick={(e)=> {e.currentTarget.blur()}}>
          <div
            className={`fixed w-full bottom-0 xl:hidden z-40`}
          >
            <Booking
              date={date}
              isAvailable={isAvailabe}
              onSubmit={handleContinueForum}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
