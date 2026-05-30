import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Raleway } from "next/font/google";



export const metadata: Metadata = {
  title: 'RIWAJ - Timeless Men\'s Fashion & Luxury Accessories',
  description: 'Discover RIWAJ: premium apparel and luxury leather accessories for the discerning man. Elevate your everyday style with quality craftsmanship and contemporary design.',
  keywords: ["mens fashion, luxury apparel, leather accessories, premium shirts, designer jeans, quality footwear, high-end menswear, RIWAJ"],
  openGraph: {
    "title": "RIWAJ - Timeless Men's Fashion & Luxury Accessories",
    "description": "Discover RIWAJ: premium apparel and luxury leather accessories for the discerning man. Elevate your everyday style with quality craftsmanship and contemporary design.",
    "url": "https://www.riwaj.com",
    "siteName": "RIWAJ",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/portrait-handsome-confident-stylish-hipster-lambersexual-model-sexy-modern-man-dressed-elegant-black-suit-fashion-male-posing-studio-near-blue-wall-isolated_158538-24065.jpg",
        "alt": "Man wearing elegant RIWAJ apparel"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "RIWAJ - Timeless Men's Fashion & Luxury Accessories",
    "description": "Discover RIWAJ: premium apparel and luxury leather accessories for the discerning man. Elevate your everyday style with quality craftsmanship and contemporary design.",
    "images": [
      "http://img.b2bpic.net/free-photo/portrait-handsome-confident-stylish-hipster-lambersexual-model-sexy-modern-man-dressed-elegant-black-suit-fashion-male-posing-studio-near-blue-wall-isolated_158538-24065.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const raleway = Raleway({
  variable: "--font-raleway",  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${raleway.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
