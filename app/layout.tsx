import type { Metadata } from "next";
import Header from "./Components/header";
import "./globals.css";



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="relative bg-neutral-950">
        <Header/>
        {children}
      </body>
    </html>
  );
}
