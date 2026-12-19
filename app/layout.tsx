import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kasiliana Oliveira | Desenvolvedora Full Stack",
  description:
    "Portfólio de Kasiliana Oliveira, desenvolvedora full stack com experiência em React, TypeScript, Python e Node.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[radial-gradient(ellipse_100%_400px_at_50%_180px,#331260,transparent_85%)] tablet:bg-[radial-gradient(ellipse_55%_590px_at_77%_330px,#331260,transparent_84%)]`}
      >
        {children}
      </body>
    </html>
  );
}
