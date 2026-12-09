"use server";
import { put, get, list } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID, RandomUUIDOptions } from "node:crypto";
import { text } from "node:stream/consumers";
import {cache} from 'react'

export interface ticketInfo {
  name: string
  phoneNumber: string
  bookedSeats: string[]
  id: number
  date: string
  time: string
  ticketid: string
  price: string
}

type seatInfo = {
  date: string;
  time: string;
  bookedSeats: string[];
  id: number;
};

export interface BookingData {
  id: number;
  bookedSeats: string[];
  date: string;
  time: string;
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
export const saveTickets = async (values: ticketInfo) => {
  const newData = {
    ...values,
    createdAt: new Date().toISOString()
  }
  await put(
    `tickets/${newData.ticketid}.json`,
    JSON.stringify(newData),
    {
      access: 'private',
      contentType: 'application/json'
    }
  )
}