import React from "react";

type RoomProps = {
  RoomNumber: string;
  id: string
  onClick: (event: React.MouseEvent<HTMLButtonElement, globalThis.MouseEvent>) => void
};

export const Rooms = ({ RoomNumber, id, onClick }: RoomProps) => {
  return (
    <button
    onClick={onClick}
    id={id}
      className={`px-2.5 py-1.5 border border-[#D6D3D1] dark:border-[#525252] rounded-2xl text-black dark:text-white `}
    >
      {RoomNumber}
    </button>
  );
};
