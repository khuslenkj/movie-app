"use client";
import { ThemeProvider } from "next-themes";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ReactNode, MouseEvent, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

type Props = {
  children: ReactNode;
};
const queryClient = new QueryClient();

export const ThemeProvide = ({ children }: Props) => {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <ThemeProvider attribute="class" defaultTheme="dark">
        <QueryClientProvider client={queryClient}>
          <Header />
          {children}
          <Footer />
        </QueryClientProvider>
      </ThemeProvider>
    </div>
  );
};
