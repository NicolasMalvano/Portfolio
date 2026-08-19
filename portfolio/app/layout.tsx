import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "Nicolás Malvano — Full Stack Developer",
  description:
    "Desarrollador Full Stack especializado en Node.js, NestJS, TypeScript, PostgreSQL y React. Luján, Buenos Aires.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={geist.className} suppressHydrationWarning>
        <div className="nebula-bg" />
        <div className="nebula-stars" />
        {children}
      </body>
    </html>
  );
}