import { ticketInfo } from "@/app/movies/_components/MoviesCheckout";
import { useQuery } from "@tanstack/react-query";
import { Metadata } from "next";
import { Ticket } from "../_components/Ticket";
import { getNowPlayingMovies } from "@/libs/tmdb";

export const instant = false;

interface TicketPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Your ticket",
    description: "Preview your ticket",
  };
}

const TicketPage = async ({ params }: PageProps<"/ticket/[ticketid]">) => {
  const movies = await getNowPlayingMovies();
  const { ticketid } = await params;
  return (
    <div className="flex justify-center">
      <Ticket ticketid={ticketid} movies={movies} />
    </div>
  );
};

export default TicketPage;
