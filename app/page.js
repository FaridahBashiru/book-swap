"use client";

import { useEffect, useState } from "react";
import Nav from "@/components/Nav";
import BookCard from "@/components/BookCard";
import { getAllBooks } from "@/lib/books";

export default function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    setBooks(getAllBooks());
  }, []);

  return (
    <main className="min-h-screen bg-paper">
      <Nav />

      <section className="max-w-5xl mx-auto px-6 pt-16 pb-14">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink max-w-xl leading-tight">
          Lend a book. Borrow a story. Meet a reader.
        </h1>
        <p className="text-muted mt-4 max-w-md leading-relaxed">
          Share the books sitting on your shelf, find your next read from
          someone nearby, and connect with people who love the same stories
          you do.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-semibold text-ink">
            On the shelf
          </h2>
          <span className="text-sm text-muted">{books.length} books</span>
        </div>

        {books.length === 0 ? (
          <p className="text-muted text-sm">
            No books yet — be the first to add one.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
