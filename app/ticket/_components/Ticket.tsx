"use client";

import { ticketInfo } from "@/libs/cloud-storage";
import { getNowPlayingMovies } from "@/libs/tmdb";
import { useQuery } from "@tanstack/react-query";
import { QRCodeSVG } from "qrcode.react";


type Props = {
  ticketid: string;
  movies: Movie[];
};

async function fetchFile(path: string): Promise<ticketInfo> {
  const res = await fetch(`/api/file?path=${encodeURIComponent(path)}`);
  if (res.status === 404) throw new Error("not-found");
  if (!res.ok) throw new Error(`Failed (${res.status})`);
  return res.json();
}

export const Ticket = ({ ticketid, movies }: Props) => {
  const ticketpath = `tickets/${ticketid}.json`;
  const { data } = useQuery({
    queryKey: ["tickets", ticketpath],
    queryFn: () => fetchFile(ticketpath),
  });
  const movie = movies.find((a) => a.id === data?.id);


  return (
    <div className="w-87.5 flex flex-col justify-center gap-4 bg-background"> 
      <div className="mb-1 text-xl font-semibold">Booking confirmed</div>
      <div className="w-full rounded-3xl border border-border overflow-hidden">
        <div className="w-full h-9 bg-black dark:bg-white text-white dark:text-black flex justify-between items-center px-4">
          <div className="text-sm font-semibold">▣ Box Office</div>
          <div className="text-xs">{`ADMIT ${data?.bookedSeats.length}`}</div>
        </div>
        <div className="h-38 w-full p-4 flex border border-border items-center gap-4 ">
          <div className="w-20 h-30 overflow-hidden rounded-2xl">
            <img
              className=""
              src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}
              alt=""
            />
          </div>
          <div>
            <div className="text-lg font-semibold">{movie?.title}</div>
            <div className="text-sm">{data?.date}</div>
          </div>
        </div>
        <div>
          <div className="h-16 flex gap-9 items-center pl-4">
            <div>
              <div className="text-xs">Showtime</div>
              <div className="text-lg font-semibold">{movie?.time}</div>
            </div>
            <div>
              <div className="text-xs">Hall</div>
              <div className="text-lg font-semibold">{movie?.hall}</div>
            </div>
            <div>
              <div className="text-xs">Seats</div>
              <div className="flex gap-1.5">
                {data?.bookedSeats.map((a) => (
                  <div className="flex px-2 py-0.5 border border-border bg-[#F5F5F5] dark:bg-[#262626] gap-1.5 rounded-sm text-sm">
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="px-4 pt-3 pb-1.5 space-y-0.5 bg-[#F5F5F580] dark:bg-[#26262680] ">
            <div className="text-xs">Ticket holder</div>
            <div className="text-base font-semibold">{data?.name}</div>
            <div className="text-xs">•••• ••••</div>
            <div className="text-base font-semibold">{`Total    ₮ ${data?.price}`}</div>
            <div className="text-xs">SAMPLE_TICKET_PREVIEW1</div>
          </div>
          <div className="flex flex-col items-center pt-2.5 pb-3.5">
            <div className="bg-white">
                <QRCodeSVG
                value={`https://movies-app-kj-220f.vercel.app//ticket/${ticketid}`}
                size={164}
                />
            </div>
            <div className="text-xs font-semibold">Scan at the entrance</div>
          </div>
        </div>
      </div>
      <div className="text-sm font-semibold">
        Save your ticket before you leave.
      </div>
      <div className="text-sm">
        Download it or take a screenshot with the QR code visible.
      </div>
      <div className="flex gap-2 h-12">
        <button className="cursor-pointer w-[170%] bg-black dark:bg-white text-white dark:text-black text-sm font-semibold rounded-lg">↓   Download ticket</button>
        <button className="cursor-pointer w-full bg-background border border-border text-sm font-semibold rounded-lg">Share</button>
      </div>
    </div>
  );
};