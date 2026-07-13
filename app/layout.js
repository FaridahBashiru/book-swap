import "./globals.css";

export const metadata = {
  title: "Book Swap — share books, meet readers",
  description: "Lend books you've read. Borrow ones you haven't. Meet other readers nearby.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body">{children}</body>
    </html>
  );
}
