import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Srideep Enterprises - Leading Business Solutions Provider",
  description: "Srideep Enterprises offers comprehensive business solutions, consulting services, and innovative strategies to help your business grow and succeed in today's competitive market.",
  keywords: "business solutions, consulting, enterprise services, Srideep Enterprises, business growth, strategic planning",
  authors: [{ name: "Srideep Enterprises" }],
  creator: "Srideep Enterprises",
  publisher: "Srideep Enterprises",
  robots: "index, follow",
  openGraph: {
    title: "Srideep Enterprises - Leading Business Solutions Provider",
    description: "Comprehensive business solutions and consulting services to drive your success",
    type: "website",
    locale: "en_US",
    siteName: "Srideep Enterprises"
  },
  twitter: {
    card: "summary_large_image",
    title: "Srideep Enterprises - Leading Business Solutions Provider",
    description: "Comprehensive business solutions and consulting services to drive your success"
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#1e40af"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-inter antialiased bg-white text-gray-900 leading-relaxed`}>
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}