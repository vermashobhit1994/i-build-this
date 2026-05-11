import type { Metadata } from "next";
import {Inter} from "next/font/google";

// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Geist } from "next/font/google";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


// const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"], 
  weight: ['400','700']
})

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// metadata tag 
export const metadata: Metadata = {
  title: "iBuildThis",
  description: "iBuildThis is a platform for building and sharing your own projects with the world",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" className={cn( inter.className, "font-sans", geist.variable)}
      // className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      
    >
      <body 
      // className="min-h-full flex flex-col">
      className={`${inter.className}`}>
        <header>ibuildthis</header>
        {children}
        <footer>i build this . All rights reserved</footer>
      </body>
    </html>
  );
}
