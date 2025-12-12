import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Providers from "@/components/Providers";
import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const figree = Figtree({
  variable: "--font-figree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Intuji Mart",
  description:
    "Intuji is a leading online mart where you can fulfill your needs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${figree.variable}  antialiased`}>
        <Providers>
          <main className="grid grid-cols-1 min-h-screen grid-rows-[1fr_auto_1fr]">
            <Header />
            <section className="bg-body-background h-[90vh] pt-6 pb-10">
              <div className="container mx-auto">{children}</div>
            </section>
          </main>
        </Providers>
        <Toaster duration={2000} position="top-right" />
      </body>
    </html>
  );
}
