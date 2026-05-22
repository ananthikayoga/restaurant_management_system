import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Restaurant POS",
  description: "Premium restaurant order management system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-black text-slate-100 min-h-screen antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
