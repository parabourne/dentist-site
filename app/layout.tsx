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
  title: "Dr. Əli Əliyev | Diş Həkimi Bakı",
  description:
    "Dr. Əli Əliyev – Bakı şəhərində peşəkar diş həkimi. İmplant, diş ağartma, ortodontiya və estetik stomatoloji xidmətlər.",
  keywords: [
    "diş həkimi",
    "stomatoloq Bakı",
    "diş implantı",
    "diş ağartma",
    "ortodont",
  ],
  metadataBase: new URL("https://yourdomain.com"),

  openGraph: {
    title: "Dr. Əli Əliyev | Diş Həkimi Bakı",
    description:
      "Peşəkar stomatoloji xidmətlər və parlaq gülüş.",
    url: "https://yourdomain.com",
    siteName: "Dr. Əli Əliyev",
    images: [
      {
        url: "/doctor.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Əli Əliyev",
      },
    ],
    locale: "az_AZ",
    type: "website",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
      >
        {children}
      </body>
    </html>
  );
}
