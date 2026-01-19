import type { Metadata } from "next";
import Header from "./Components/header";
import "./globals.css";
import Footer from "./Components/footer";
import { Poppins, Roboto } from "next/font/google";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});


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
        <Footer/>
      </body>
    </html>
  );
}
