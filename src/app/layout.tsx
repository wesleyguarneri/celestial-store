import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Celestial Store",
  description: "Celestial Store",
};

const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/checkout", label: "Checkout" },
];


export default function RootLayout({children,}: Readonly<{
  children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}  antialiased`}>
        <div className="app-shell">
          <header className="bg-zinc-900">
            <Link href="/" className="brand">
              Celestial Store
            </Link>
            <nav className="nav-links">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="nav-link">
                  {link.label}
                </Link>
              ))}
            </nav>
          </header>

          <main className="page">{children}</main>

          <footer className="footer">
            <div>Built with Next.js App Router + TypeScript</div>
          </footer>
        </div>
      </body>
    </html>
  );
}