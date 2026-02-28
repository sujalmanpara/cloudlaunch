import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "CloudLaunch — OpenClaw Hosting Platform",
    template: "%s | CloudLaunch",
  },
  description:
    "Deploy, manage, and scale your OpenClaw AI agents in the cloud. One-click deployment, real-time monitoring, and seamless integrations.",
  metadataBase: new URL("https://cloudlaunch.dev"),
  openGraph: {
    title: "CloudLaunch — OpenClaw Hosting Platform",
    description: "Deploy AI agents to the cloud in seconds.",
    siteName: "CloudLaunch",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CloudLaunch",
    description: "Deploy AI agents to the cloud in seconds.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${inter.variable} font-sans min-h-screen`}>
        {children}
        {/* Analytics placeholder — replace with your provider */}
        {process.env.NEXT_PUBLIC_ANALYTICS_ID && (
          <script
            defer
            data-domain="cloudlaunch.dev"
            src={`https://plausible.io/js/script.js`}
          />
        )}
      </body>
    </html>
  );
}
