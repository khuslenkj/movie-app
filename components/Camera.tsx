"use client";
import React, { useEffect } from "react";
import { useState } from "react";
import { error } from "console";
import { useZxing } from "react-zxing";
import { ScanLine, Camera } from "lucide-react";

export const CameraScanner = () => {
  const [paused, setPaused] = useState(false);
  const [result, setResult] = useState("");
  const [enable, setEnable] = useState(false);
  const handleEnable = () => {
    setEnable((current) => !current);
  };

  const isValidWebUrl = (text: string): boolean => {
    try {
      const parsed = new URL(text);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  };

  const { ref } = useZxing({
    paused,
    formats: ["qr_code"],
    onDecodeResult(decoded) {
      const scannedText = decoded.rawValue.trim();

      if (isValidWebUrl(scannedText)) {
        setPaused(true);
        window.location.href = scannedText;
      }
    },
  });

  return (
    <div className="min-w-87.5 max-w-118 rounded-2xl p-6 border border-[#E5E5E5] dark:border-[#525252] ">
      <div className="w-full h-72 rounded-xl mb-5 bg-black overflow-hidden relative ">
        <video
          muted
          playsInline
          ref={ref}
          className={`w-full h-full ${enable ? "" : "hidden"}`}
        ></video>
        <div
          className={`w-full h-full flex-col justify-center items-center gap-4 ${enable ? "hidden" : "flex"} text-white`}
        >
          <div>
            <ScanLine size={80} />
          </div>
          <div>Position the ticket QR inside the frame</div>
        </div>
      </div>
      <button
        type="button"
        onClick={handleEnable}
        className="w-full h-12 rounded-xl mb-4 bg-black dark:bg-white text-white dark:text-black flex justify-center items-center gap-1"
      >
        <Camera size={15} />
        {enable ? "Disable camera" : "Enable camera"}
      </button>
      <div className="text-xs font-normal text-[#737373] dark:text-[#A1A1A1] ">
        Camera access requires HTTPS or localhost. Scan only Box Office tickets.
        The camera stops after a successful scan.
      </div>
    </div>
  );
};
