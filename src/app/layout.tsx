import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Church Check-In",
  description: "A simple check-in app for churches",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-gray-800 p-4">
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className="text-white text-lg font-bold">Church Check-In</Link>
            <div>
              <Link href="/" className="text-gray-300 hover:text-white mr-4">Home</Link>
              <Link href="/check-in" className="text-gray-300 hover:text-white">Check-In</Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
