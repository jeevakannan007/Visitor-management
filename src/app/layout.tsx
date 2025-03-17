import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Open_Sans } from "next/font/google";



const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], // Choose the weights you need
  display: "swap",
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
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />

      </head>
      <body
        className={openSans.className}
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
