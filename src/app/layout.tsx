import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@fontsource/open-sans/index.css";
import "@fontsource/poppins/index.css";
import "@fontsource/inter/index.css";
import { Toaster } from "react-hot-toast";
import { Open_Sans } from "next/font/google";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";


const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], 
  display: "swap",
});

export const metadata: Metadata = {
  title: "Doorway",
  description: "Doorway is a smart visitor management app for security guards, designed to streamline check-ins, check-outs, and access control at gated premises",
  icons: {
    icon: '/DoorWayLogo.svg',             
    shortcut: '/DoorWayLogo.svg',
    apple: '/DoorWayLogo.svg',
  },  
  openGraph: {
    title: "Doorway",
    description: "Doorway is a smart visitor management app for security guards, designed to streamline check-ins, check-outs, and access control at gated premises",
    siteName: "Doorway",
    images: [
      {
        url: "https://doorway.bluewings.in/DoorwayWebsiteLogo.png", 
        width: 1200,
        height: 630,
        alt: "Doorway App Preview",
      },
    ],
    type: "website",
  },
};


export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
  maximumScale: 1.0,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
    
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
