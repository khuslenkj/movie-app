"use server";
import { put } from "@vercel/blob";
import { randomUUID, RandomUUIDOptions } from "node:crypto";

type seatInfo = {
  date: string;
  time: string;
  bookedSeats: string[];
  id: number;
};

export const saveSeats = async (values: seatInfo) => {
  const newData = {
    ...values,
    createdAt: new Date().toISOString(),
  };
  await put(
    `seats/${newData.id}-${newData.date}-${newData.time}.json`,
    JSON.stringify(newData),
    {
      access: "private",
      allowOverwrite: true,
      contentType: "application/json",
    },
  );
};
