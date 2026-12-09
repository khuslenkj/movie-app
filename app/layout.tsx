import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { ThemeProvider } from "next-themes";
import { Footer } from "@/components/Footer";
import { ThemeProvide } from "@/components/ThemeProvide";

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});


export const metadata: Metadata = {
  title: "Box Office",
  description: "Find the best movies",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${geistSans.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans min-h-screen w-screen h-auto flex flex-col px-0 xl:px-20 relative overflow-x-hidden">
        <ThemeProvide children={children}/>
        </body>
    </html>
  );
}
