import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Create Nepal",
  description: "Connecting brands and influencers in Nepal",
  icons: {
    icon: [
      { url: '/logo.png' },
      { url: '/logo.png', sizes: '48x48' },
      { url: '/logo.png', sizes: '128x128' },
    ],
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}