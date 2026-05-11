import type { Metadata } from "next";
import {Outfit} from "next/font/google";
import { Inter } from "next/font/google";

// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// import { cn } from "@/lib/utils";
// import { Geist } from "next/font/google";

// const geist = Geist({subsets:['latin'],variable:'--font-sans'});


// const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"], 
  weight: ['400','700']
})

const outfit = Outfit({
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
  title: "iBuildThis - Share Your creations, Discover New Launches",
  description: 
  `A community for creators to showcase their apps, 
  AI tools, SaaS products, and creative projects. 
  Authentic launches, real builders, genuine feedback.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" 
      // className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
      <body 
      // className="min-h-full flex flex-col">
      className={`${outfit.className}`}>
        <header>ibuildthis</header>
        {children}
        <footer>i build this . All rights reserved</footer>
      </body>
    </html>
  );
}
