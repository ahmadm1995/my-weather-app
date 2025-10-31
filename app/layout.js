import localFont from "next/font/local";
import "./globals.css";
import NavBar from "@/components/NavBar";
import { SearchContext, SearchProvider } from "@/context/SearchContext";

const dmSans = localFont({
  src: "../public/assets/fonts/DM_Sans/DMSans-VariableFont_opsz,wght.ttf",
  variable: "--font-dm-sans",
});

const bricolageGrotesque = localFont({
  src: "../public/assets/fonts/Bricolage_Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf",
  variable: "--font-bricolage",
});

export const metadata = {
  title: "My App",
  description: "A blank Next.js app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${bricolageGrotesque.variable}`}>
    <SearchProvider>
      <body className="bg-[#02012C] font-sans w-full px-[140px] pt-[50px] pb-[80px] min-h-screen">
        <NavBar />
        {children}
      </body>
    </SearchProvider>
    </html>
  );
}
