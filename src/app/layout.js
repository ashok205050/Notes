import { Inter, Playfair_Display } from "next/font/google"; 
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-playfair' });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${playfair.variable} bg-[#F4F1EA]`}> 
        <div className="max-w-5xl mx-auto p-4 md:p-8">
          <Navbar />
          <div className="mt-12">{children}</div>
        </div>
      </body>
    </html>
  );
}