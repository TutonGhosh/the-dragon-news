import "./globals.css";
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});


export default function RootLayout({ children }) {
  return (
    <html
      lang="en" data-theme="light">
      <body className={`${poppins.className} m-5`}>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
