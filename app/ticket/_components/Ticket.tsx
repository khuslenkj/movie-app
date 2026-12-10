"use client";

import { ticketInfo } from "@/libs/cloud-storage";
import { useQuery } from "@tanstack/react-query";
import { QRCodeSVG } from "qrcode.react";
import { toPng } from "html-to-image";
import { ChangeEvent, useRef, useState, MouseEvent } from "react";
import { StaffForm } from "../_components/StaffForm";
import { useRouter } from "next/navigation";

type Props = {
  ticketid: string;
  movies: Movie[];
  isStaff: boolean;
};

async function fetchFile(path: string): Promise<ticketInfo> {
  const res = await fetch(`/api/file?path=${encodeURIComponent(path)}`);
  if (res.status === 404) throw new Error("not-found");
  if (!res.ok) throw new Error(`Failed (${res.status})`);
  return res.json();
}

export const Ticket = ({ ticketid, movies, isStaff }: Props) => {
  const [checked, setCheked] = useState(false);
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false)
  const { push } = useRouter();
  const targetDivRef = useRef<HTMLDivElement>(null);
  const ticketpath = `tickets/${ticketid}.json`;
  const { data } = useQuery({
    queryKey: ["tickets", ticketpath],
    queryFn: () => fetchFile(ticketpath),
  });
  const movie = movies.find((a) => a.id === data?.id);

  const pin = value === "123";

  const handleValue = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.currentTarget.value);
  };

  const handleSubmit = (event: MouseEvent<HTMLButtonElement>) => {
    event?.preventDefault();
    if (!pin) {
      setWrong(true)
      return
    };
    pin && setWrong(false)
    pin && setCheked(true);
    pin && push("/scan");
  };

  const handleDownload = async () => {
    const pic = targetDivRef.current;
    if (!pic) return;

    try {
      const dataUrl = await toPng(pic, {
        includeQueryParams: true,
        cacheBust: false,
        pixelRatio: 2,
      });

      const link = document.createElement("a");
      link.download = `${data?.ticketid}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.log(error)
      throw new Error("Download failed");
    }
  };

  const handleShare = async () => {
    const shareURL =
      `movies-app-kj-220f.vercel.app/ticket/${data?.ticketid}` ||
      window.location.href;
    const shareTitle = `Box office · ${movie?.title}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          url: shareURL,
        });
      } catch (error) {
        throw new Error("Sharing failed.");
      }
    }
  };

  return (
    <div className="w-87.5 flex flex-col justify-center gap-4 bg-background mb-10">
      <div className={`${isStaff ? "hidden" : ""}  mb-1 text-xl font-semibold`}>
        Booking confirmed
      </div>
      <div
        ref={targetDivRef}
        className="w-full rounded-3xl border border-border overflow-hidden bg-background"
      >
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
                  <div
                    key={a}
                    className="flex px-2 py-0.5 border border-border bg-[#F5F5F5] dark:bg-[#262626] gap-1.5 rounded-sm text-sm"
                  >
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="px-4 pt-3 pb-1.5 space-y-0.5 bg-[#F5F5F580] dark:bg-[#26262680] ">
            <div className="text-xs">Ticket holder</div>
            <div className="text-base font-semibold">{data?.name}</div>
            <div className="text-xs">{`•••• ••${data?.phoneNumber.slice(6, 8)}`}</div>
            <div className="text-base font-semibold">{`Total    ₮ ${data?.price}`}</div>
            <div className="text-xs">{ticketid}</div>
          </div>
          <div
            className={`${isStaff ? "hidden" : "flex"} flex-col items-center pt-2.5 pb-3.5`}
          >
            <div className="bg-white p-2">
              <QRCodeSVG
                value={`https://movies-app-kj-220f.vercel.app//ticket/${ticketid}?qr=1`}
                size={164}
              />
            </div>
            <div className="text-xs font-semibold">Scan at the entrance</div>
          </div>
        </div>
      </div>
      <div className={`${isStaff ? "hidden" : ""} text-sm font-semibold`}>
        Save your ticket before you leave.
      </div>
      <div className={`${isStaff ? "hidden" : ""} text-sm`}>
        Download it or take a screenshot with the QR code visible.
      </div>
      <div className={`${isStaff ? "hidden" : "flex"} gap-2 h-12`}>
        <button
          onClick={handleDownload}
          className="cursor-pointer w-[170%] bg-black dark:bg-white text-white dark:text-black text-sm font-semibold rounded-lg"
        >
          ↓ Download ticket
        </button>
        <button
          onClick={handleShare}
          className="cursor-pointer w-full bg-background border border-border text-sm font-semibold rounded-lg"
        >
          Share
        </button>
      </div>
      {isStaff && (
        <StaffForm
          checked={checked}
          handleSubmit={handleSubmit}
          handleValue={handleValue}
          pin={pin}
          wrong={wrong}
          value={value}
        />
      )}
    </div>
  );
};
