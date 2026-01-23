import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import Providers from "../provider/providers";
import "./globals.css";

const mulish = Mulish({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lucky Spin",
  description: "Vòng quay may mắn nhận voucher",
  
  openGraph: {
    title: 'Lucky Spin',
    description: 'Quay thưởng – nhận quà – trải nghiệm mượt mà',
    url: 'https://spin-self-three.vercel.app/',
    siteName: 'Lucky Spin',
    images: [
      {
        url: 'https://spin-self-three.vercel.app/assets/images/banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Lucky Spin Banner',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Lucky Spin',
    description: 'Quay thưởng – nhận quà hấp dẫn',
    images: ['https://spin-self-three.vercel.app/assets/images/banner.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${mulish.className}`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
