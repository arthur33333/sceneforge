import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/Navbar";
import config from "@/lib/config";

const font = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  metadataBase: new URL(config.siteUrl),
  title: {
    default: `${config.appName} - AI Video Generator Studio`,
    template: `%s | ${config.appName}`,
  },
  description: config.description,
  applicationName: config.appName,
  keywords: ["AI video generator", "text to video", "image to video", "Veo 3.1", "AI video studio", config.appName],
  authors: [{ name: config.appName }],
  creator: config.appName,
  publisher: config.appName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: config.appName,
    title: `${config.appName} - AI Video Generator Studio`,
    description: config.description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${config.appName} - AI Video Generator Studio`,
    description: config.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  const theme = process.env.NEXT_PUBLIC_THEME || "indigo";

  return (
    <html
      lang="en"
      className="h-dvh w-full transition-colors duration-500"
      data-theme={theme}
      style={{ colorScheme: "light" }}
    >
      <body
        className={`${font.className} h-dvh w-full flex flex-col antialiased transition-colors duration-500`}
      >
        <Providers>
          <Navbar />
          <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
