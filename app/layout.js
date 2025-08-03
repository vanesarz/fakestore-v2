import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-babypink text-darktext font-inter flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow px-4 py-8 max-w-6xl mx-auto">{children}</main>
        <Footer />
      </body>
    </html>
  );
}