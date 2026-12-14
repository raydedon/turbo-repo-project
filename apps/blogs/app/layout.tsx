import type { Metadata } from "next";
import localFont from "next/font/local";
import ApolloProvider from "../components/ApolloProvider";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Blogs",
  description: "Blogs microfrontend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <header className="flex items-center gap-6 border-b border-border px-8 py-4">
          <a
            href="/"
            className="flex items-center text-lg leading-none font-bold text-foreground"
          >
            Blogs
          </a>
          <nav className="ml-auto flex items-center gap-4">
            <a
              href="/users"
              className="flex items-center text-sm leading-none font-medium"
            >
              Users
            </a>
          </nav>
        </header>
        <ApolloProvider>
          <main className="mx-auto max-w-[1200px] p-8">{children}</main>
        </ApolloProvider>
      </body>
    </html>
  );
}
