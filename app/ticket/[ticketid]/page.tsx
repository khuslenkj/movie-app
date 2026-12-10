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

const TicketPage = async ({
  params,
  searchParams,
}: PageProps<"/ticket/[ticketid]">) => {
  const movies = await getNowPlayingMovies();
  const { ticketid } = await params;

  const { qr } = await searchParams;

  const isStaff = qr === '1'

  return (
    <div className="flex flex-col items-center justify-center">
      <Ticket ticketid={ticketid} movies={movies} isStaff={isStaff} />
    </div>
  );
};

export default TicketPage;
