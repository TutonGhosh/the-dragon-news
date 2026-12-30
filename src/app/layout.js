import "./globals.css";
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

export const metadata = {
  title: "The Dragon News",
  description: "A online based news site.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en" data-theme="light">
      <body className={`${poppins.className} p-5 max-w-7xl mx-auto`}>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
