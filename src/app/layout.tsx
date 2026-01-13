import type { Metadata } from "next";
import "./globals.css";
import { Open_Sans } from "next/font/google";
import ReactQueryProvider from "@/app/ReactQueryProvider";
import React from "react";
import WrapperSessionProvider from "@/app/components/WrapperSessionProvider";
const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Owlexa",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={openSans.className}>
        <ReactQueryProvider>
          <WrapperSessionProvider>{children}</WrapperSessionProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
