import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Visitor management",
  icons: {
    icon: "/next.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0"
        />

      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Toaster
          position="top-right"
          toastOptions={{
            className: "bg-gray-800 text-white px-4 py-2 text-[17px] rounded-md shadow-md",
            duration: 3000,
            error: {
              style: {
                background: "#F24141",
                color: "#fff",
                whiteSpace: "normal",
                textAlign: "left",
                padding: "12px",
                borderRadius: "6px",
                maxWidth: "410px",
              },
              iconTheme: {
                primary: "#fff",
                secondary: "#F24141",
              },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
