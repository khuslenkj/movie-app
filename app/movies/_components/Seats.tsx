import { HallId, hallIds, HALLS } from "@/constants/hall";
import { randomUUID } from "crypto";
import { MouseEvent, useContext, useState } from "react";
import { ticketContext } from "./context";
import { ticketInfo } from "./MoviesCheckout";
import { BookingData } from "@/libs/cloud-storage";

type Props = {
  hall: HallId;
  onSelect: (event: MouseEvent<HTMLButtonElement>) => void;
  bookedSeats: BookingData | undefined;
};

export const Seats = ({ hall, onSelect, bookedSeats }: Props) => {
  const selectedHall = HALLS[hall] as Hall;
  const selectedSeats = useContext(ticketContext);

  return (
    <div className="w-full xl:w-221 min-w-175 space-y-3 border border-neutral-200 dark:border-border rounded-2xl flex flex-col items-center justify-center pb-10">
      <div className="w-md h-5 border-t border-red-400 rounded-t-full mt-10 "></div>
      <div>Screen this way</div>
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
              // const vip = selectedHall.vipRows.includes(rowLabel)
              //   ? "bg-[#FE9A0033] dark:bg-[#FE9A0033] border-amber-600 dark:text-[#FEE685]"
              //   : "border-zinc-500 bg-[#71717B33]";
              const state = bookedSeats?.bookedSeats.includes(
                `${rowLabel}${index + 1}`,
              )
                ? "border-zinc-500 bg-[#71717B33] opacity-30 cursor-not-allowed line-through"
                : selectedSeats.some(
                      (seat) => seat.seatId === `${rowLabel}${index + 1}`,
                    )
                  ? "bg-black dark:bg-white border-[#9F0712] text-white dark:text-black"
                  : selectedHall.vipRows.includes(rowLabel)
                    ? "bg-[#FE9A0033] dark:bg-[#FE9A0033] border-amber-600 dark:text-[#FEE685]"
                    : "border-zinc-500 bg-[#71717B33]";
              return (
                <div
                  key={`${rowLabel}${index + 1}`}
                  className={`size-8 ${selectedHall.aislesAfter.includes(index + 1) ? "mr-5" : "mr-2"}`}
                >
                  <button
                    onClick={onSelect}
                    key={`${rowLabel}${index + 1} b`}
                    id={`${rowLabel}${index + 1}`}
                    disabled={bookedSeats?.bookedSeats.includes(
                      `${rowLabel}${index + 1}`,
                    )}
                    value={
                      selectedHall.vipRows.includes(`${rowLabel}`)
                        ? 40000
                        : 20000
                    }
                    className={` size-8 rounded-t-[10px] rounded-b-lg border-b-[3px] text-xs font-medium ${remove} ${state}`}
                  >
                    {bookedSeats?.bookedSeats.includes(
                      `${rowLabel}${index + 1}`,
                    )
                      ? "X"
                      : `${index + 1}`}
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
