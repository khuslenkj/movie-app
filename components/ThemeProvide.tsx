"use client";
import { ThemeProvider } from "next-themes";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ReactNode, MouseEvent, useState } from "react";

type Props = {
  children: ReactNode;
};

export const ThemeProvide = ({ children }: Props) => {
  return (
    <div>
      <ThemeProvider attribute="class" defaultTheme="dark">
        <Header/>
        {children}
        <Footer />
      </ThemeProvider>
    </div>
  );
};
