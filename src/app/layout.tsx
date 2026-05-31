import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Gopal | Full Stack Developer",
  description:
    "Premium portfolio for Gopal, a Full Stack Developer building scalable digital products with modern frontend, backend, cloud, and AI technologies.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"),
  openGraph: {
    title: "Gopal | Full Stack Developer",
    description:
      "A premium black portfolio for Gopal, focused on scalable products, technical clarity, and modern software delivery.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gopal | Full Stack Developer",
    description:
      "A premium black portfolio for Gopal, focused on scalable products, technical clarity, and modern software delivery.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}