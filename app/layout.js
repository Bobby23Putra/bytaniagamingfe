import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
    title: "Bytania Gaming",
    description: "Explore Games, RNG, & Fun",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-zinc-900 text-white">
                <Navbar />
                <main className="min-h-screen">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
