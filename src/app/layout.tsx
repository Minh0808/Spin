import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import Providers from "../provider/providers";
import "./globals.css";

const mulish = Mulish({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lucky Spin",
  description: "Ứng dụng Lucky Spin cho phép người dùng đăng nhập, quay thưởng và quản lý sản phẩm một cách nhanh chóng và an toàn.",
  
  openGraph: {
    title: 'Lucky Spin',
    description: 'Quay thưởng – nhận quà – trải nghiệm mượt mà',
    url: 'https://spin-weld-alpha.vercel.app',
    siteName: 'Lucky Spin',
    images: [
      {
        url: 'https://spin-weld-alpha.vercel.app/banner.jpg',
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
    description: 'Quay thưởng trực tuyến – nhận quà hấp dẫn',
    images: ['https://spin-weld-alpha.vercel.app/banner.jpg'],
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
