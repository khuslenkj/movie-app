import { ChangeEventHandler, SubmitEvent } from "react";
import {
  Field,
  FieldSet,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field";
import { ticketInfo } from "./MoviesCheckout";
import { ShieldCheck, X } from "lucide-react";
import { ForumField } from "./ForumField";
import { UseFormReturn } from "react-hook-form";

type Props = {
  movie: Movie;
  date: string;
  selectedSeats: ticketInfo[];
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => Promise<void>;
  ForumHide: () => void;
  hidden: boolean;
  forum: UseFormReturn<any>;
};

export const Forum = ({
  movie,
  date,
  selectedSeats,
  onSubmit,
  ForumHide,
  hidden,
  forum,
}: Props) => {
  const hide = hidden ? "hidden" : "";
  return (
    <form
      onSubmit={onSubmit}
      className={`w-screen h-screen fixed top-0 left-0 bg-black/20 flex justify-center items-center z-50 ${hide}`}
    >
      <div className="max-w-lg bg-background relative w-full p-4 rounded-4xl border border-border space-y-3">
        <button
          onClick={ForumHide}
          type="button"
          className="absolute right-4 p-1.5 border rounded-md border-black dark:border-white text-black dark:text-white cursor-pointer"
        >
          <X size={16} />
        </button>
        <div className="text-2xl font-medium">You're almost there</div>
        <div className="text-sm font-normal">
          Add your details to reserve these seats. No payment is collected in
          this learning app.
        </div>
        <div className="w-full border border-border rounded-2xl p-3 space-y-2">
          <div>{movie.title}</div>
          <div>{`${date} · ${movie.time} · Seats ${selectedSeats.map((seat) => seat.seatId).join(", ")}`}</div>
          <div className="w-full h-px bg-neutral-200"></div>
          <div className="flex w-full justify-between ">
            <div>{`${selectedSeats.length} tickets`}</div>
            <div>{`₮ ${selectedSeats.reduce((sum, seat) => sum + seat.price, 0)}`}</div>
          </div>
        </div>
        <div>
          <ForumField
            label="Full name *"
            name="username"
            control={forum.control}
            placeHolder="Your full name"
          />
          <ForumField
            label="Phone number *"
            name="phoneNumber"
            control={forum.control}
            placeHolder="99112233"
          />
        </div>
          <button
            type="submit"
            className="w-full h-12 rounded-2xl flex justify-center items-center bg-black dark:bg-white text-white dark:text-black"
          >
            <ShieldCheck size={16} />
            <span className="ml-1">{forum.formState.isSubmitting ? 'Confirming...' :  `Confirm booking · ₮ ${selectedSeats.reduce((sum, seat) => sum + seat.price, 0)}`}</span>
          </button>
        <div className="justify-self-center text-xs">
          Keep your ticket link private. Your QR code is your entry pass.
        </div>
      </div>
    </form>
  );
};
