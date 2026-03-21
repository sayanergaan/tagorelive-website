import  type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { GoogleAnalytics } from '@next/third-parties/google';

const inter = Inter({ subsets: ["latin"] });

// --- THE SEO ENGINE ---
export const metadata: Metadata = {
    title: "TagoreLive | Rabindrasangeet Archive",
    description: "An authentic Rabindrasangeet archive, studio, and learning platform. Experience timeless melodies with modern audio engineering.",
    openGraph: {
        title: "TagoreLive | Rabindrasangeet Archive",
        description: "An authentic Rabindrasangeet archive, studio, and learning platform.",
        url: "https://tagorelive.com", // You will update this to your real domain later!
        siteName: "TagoreLive",
        locale: "en_US",
        type: "website",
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
            <meta name="google-adsense-account" content="ca-pub-1340143821874542"/>
        </head>
        <body className={`${inter.className} min-h-screen flex flex-col`}>

        <Navbar />

        {/* 'flex-grow' pushes the footer all the way to the bottom if the page is short */}
        <div className="flex-grow">
            {children}
        </div>

        <Footer />

        {/* Google Analytics Script */}
        <GoogleAnalytics gaId="G-D1DW85LNYC" />

        </body>
        </html>
    );
}