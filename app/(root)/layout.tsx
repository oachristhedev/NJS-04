import React from "react";
import { Mulish } from "next/font/google";
import "../globals.css";
import { title } from "process";

// Load Mulish from Google Fonts
const mulish = Mulish({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"], // choose weights you need
  variable: "--font-mulish", // register as CSS variable
});

export const meta = {
  title: "My third Project",
  description: "Random project just like the previous one.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header></header>
        <main>{children}</main>
        <footer></footer>
      </body>
    </html>
  );
}
