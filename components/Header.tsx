import { useTheme } from "next-themes";
import { ScanLine, Moon, Clapperboard, Sun } from "lucide-react";
import Link from "next/link";
import Scan from "@/app/scan/page";

export const Header = () => {
  const { setTheme, resolvedTheme } = useTheme();

  const handleMode = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="h-16.25 w-full px-5 flex justify-between items-center sticky top-0 bg-background z-50">
      <Link href={"/"} className="flex items-center space-x-2 cursor-pointer">
        <div className=" bg-[#9F0712] rounded-xl p-2 ">
          <Clapperboard size={22} color="white" />
        </div>
        <div className="text-2xl font-black text-black dark:text-white ">
          Box Office
        </div>
      </Link>
      <div className="flex space-x-1 items-center">
        <Link href='/#MainMovie' className="hidden md:flex text-sm font-normal text-[#737373] dark:text-[#A1A1A1] ">
          Now showing
        </Link>
        <Link href={'/scan'} className="border border-black rounded-lg p-2">
          <ScanLine size={16} className="text-black dark:text-white" />
        </Link>
        <button
          type="button"
          onClick={handleMode}
          className=" border border-black rounded-lg p-2 cursor-pointer"
        >
          <Sun size={16} className="text-white hidden dark:block" />

          <Moon size={16} className="text-black dark:hidden" />
        </button>
      </div>
    </header>
  );
};
