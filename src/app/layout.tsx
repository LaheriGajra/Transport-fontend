import type { Metadata } from "next";
import { Figtree, Syne } from "next/font/google";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { RecordsProvider } from "@/components/providers/RecordsProvider";
import "./globals.css";

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "TransWeb · TransportOS",
  description:
    "Transport office software for India — issue bilty, bill parties and track consignments from one web desk.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${body.variable} ${display.variable} antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <RecordsProvider>{children}</RecordsProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
