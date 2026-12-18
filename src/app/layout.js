import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BlueMouseDragEffect from "@/components/BlueMouseDragEffect";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "sandhiya college arts and science  | Admissions & CRM",
  description: "Official admissions portal for Apex Institute of Technology & Sciences. Explore engineering, science, and business programs, or enquire live via our AI chatbot admissions counselor.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <BlueMouseDragEffect />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: '12px',
              background: '#0f172a',
              color: '#f8fafc',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              fontSize: '12px',
              fontWeight: '600',
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
