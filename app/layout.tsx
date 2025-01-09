import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "./UI/components/layout/header";
import { Footer } from "./UI/components/layout/footer";

const myFont = localFont({
  src: "../public/fonts/tt.woff2",
});

export const metadata: Metadata = {
  title: "aetherOS Marketplace",
  description:
    "Explore the aetherOS Marketplace to discover, share, and deploy AI workflows effortlessly. Browse pre-built workflows, AI models, and integrations with popular tools and platforms. Powered by aetherOS, this marketplace empowers developers to streamline automation, leveraging OpenAI and other cutting-edge technologies. Compatible with Linux and Docker for seamless deployment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${myFont.className} antialiased bg-[url('/bg-2.webp')] bg-no-repeat bg-top bg-cover`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
