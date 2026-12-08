import React from "react";
import { Search } from "lucide-react";
import { ChangeEventHandler } from "react";

type Props = {
  length: number
  filtered: Movie[]
  onChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement>
  searchValue: string
}

export const SearchInput = ({length, filtered, onChange, searchValue}: Props) => {

  return (
    <div className="flex flex-wrap items-start justify-between space-y-11.5">
      <div className="flex items-baseline gap-2.5">
        <div className="flex items-center text-3xl font-bold text-[#0A0A0A] dark:text-white">
          Now showing
        </div>
        <div className="text-sm font-normal text-[#737373] dark:text-[#A1A1A1] ">
          {`${length} movies`}
        </div>
      </div>
      <form onSubmit={(event) => event.preventDefault()} className="w-87.5 md:w-[288px] h-11 rounded-3xl border border-[#D6D3D1] dark:border-[#525252] flex items-center pl-3 gap-3">
        <Search size={17} className="text-[#737373] dark:text-[#A1A1A1]" />
        <input
          onChange={onChange}
          value={searchValue}
          type="text"
          placeholder="Find your next movie"
          className="w-full text-[#737373] dark:text-[#A1A1A1] outline-none focus:text-black focus:dark:text-white"
        />
      </form>
    </div>
  );
};
