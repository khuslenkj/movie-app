"use server";
import { put, get, list } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID, RandomUUIDOptions } from "node:crypto";
import { text } from "node:stream/consumers";
import {cache} from 'react'

type seatInfo = {
  date: string;
  time: string;
  allbookedSeats: string[];
  id: number;
};

export interface BookingData {
  id: number;
  bookedSeats: string[];
  date: string;
  time: string;
  createdAt: string;
}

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