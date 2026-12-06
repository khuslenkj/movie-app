import { HallId, hallIds, HALLS } from "@/constants/hall";
import { randomUUID } from "crypto";
import { MouseEvent, useContext, useState } from "react";
import { ticketContext } from "./context";
import { ticketInfo } from "./MoviesCheckout";

type Props = {
  hall: HallId;
  onSelect: (event: MouseEvent<HTMLButtonElement>) => void;
  selectedSeats: ticketInfo[];
};

export const Seats = ({ hall, onSelect, selectedSeats }: Props) => {
  const selectedHall = HALLS[hall] as Hall;
  const selected = useContext(ticketContext);

  return (
    <div className="max-w-221 min-w-176 space-y-3">
      {Array.from({ length: selectedHall.rows }, (_, index) => {
        const rowLabel = String.fromCharCode(65 + index);
        return (
          <div key={rowLabel} className="flex">
            <div className="mr-6 w-3 h-4 flex items-center">{rowLabel}</div>
            {Array.from({ length: selectedHall.columns }, (_, index) => {
              const remove = selectedHall.removed.includes(
                `${rowLabel}${index + 1}`,
              )
                ? "hidden"
                : "";
              const allSelected = selectedSeats.map((seat) =>
                seat.seatId === `${rowLabel}${index + 1}`
                  ? "bg-black dark:bg-white border-[#9F0712] text-white dark:text-yellow"
                  : "",
              );
              const finalSelected = selectedSeats.includes({
                seatId: `${rowLabel}${index + 1}`,
                price: selectedHall.vipRows.includes(`${rowLabel}`)
                        ? 40000
                        : 20000,
                active: true
              }) ? 'bg-black dark:bg-white border-[#9F0712] text-white dark:text-black' : '';
              const vip = selectedHall.vipRows.includes(`${rowLabel}`)
                ? "bg-[#FE9A0033] dark:bg-[#FE9A0033] border-amber-600 dark:text-[#FEE685]"
                : "border-zinc-500 bg-[#71717B33]";
              return (
                <div
                  key={`${rowLabel}${index + 1}`}
                  className={`size-8 ${index + 1 === selectedHall.aislesAfter[0] ? "mr-5" : "mr-2"} ${index + 1 === selectedHall.aislesAfter[1] ? "mr-5" : "mr-2"}`}
                >
                  <button
                    onClick={onSelect}
                    key={`${rowLabel}${index + 1} b`}
                    id={`${rowLabel}${index + 1}`}
                    value={
                      selectedHall.vipRows.includes(`${rowLabel}`)
                        ? 40000
                        : 20000
                    }
                    className={`cursor-pointer size-8 rounded-t-[10px] rounded-b-lg border-b-[3px] text-xs font-medium ${remove} ${allSelected} ${vip}`}
                  >
                    {index + 1}
                  </button>
                </div>
              );
            })}
            <div className="w-3 h-4 flex items-center ml-4 ">{rowLabel}</div>
          </div>
        );
      })}
    </div>
  );
};
