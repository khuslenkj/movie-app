import { useContext } from "react";
import { ticketContext } from "./context";
import {ArrowRight} from 'lucide-react'

export const MobileBooking = () => {
  const selectedseats = useContext(ticketContext);
  const count = selectedseats.length;
  const totalPrice = selectedseats.reduce((sum, seat) => sum + seat.price, 0);
  return (
    <div className="bg-background w-full h-18 flex justify-between items-center px-5 absolute bottom-0 z-30 xl:hidden">
      <div className="space-y-0.5">
        <div>{`₮ ${totalPrice}`}</div>
        <div>{`${count} seats selected`}</div>
      </div>
      <button className="text-sm font-medium text-white dark:text-black bg-black dark:bg-white py-1.5 px-2.5 rounded-xl flex gap-1 items-center">
        <span>Review seats</span>
        <ArrowRight size={16}/>
      </button>
    </div>
  );
};
