"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import { addBook } from "@/lib/books";

export default function AddBook() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    author: "",
    condition: "Good",
    owner: "",
    note: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.author || !form.owner) return;
    addBook(form);
    router.push("/");
  }

  return (
    <main className="min-h-screen bg-paper">
      <Nav />

      <section className="max-w-lg mx-auto px-6 py-16">
        <h1 className="font-display text-3xl font-semibold text-ink mb-2">
          Add a book to the shelf
        </h1>
        <p className="text-muted text-sm mb-8">
          Share a book you're happy to lend out.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Book title
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full rounded-md border border-ink/15 bg-card px-3 py-2 text-ink outline-none focus:border-forest"
              placeholder="e.g. Half of a Yellow Sun"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Author
            </label>
            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              required
              className="w-full rounded-md border border-ink/15 bg-card px-3 py-2 text-ink outline-none focus:border-forest"
              placeholder="e.g. Chimamanda Ngozi Adichie"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Condition
            </label>
            <select
              name="condition"
              value={form.condition}
              onChange={handleChange}
              className="w-full rounded-md border border-ink/15 bg-card px-3 py-2 text-ink outline-none focus:border-forest"
            >
              <option>Like new</option>
              <option>Good</option>
              <option>Fair</option>
              <option>Well loved</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Your name
            </label>
            <input
              name="owner"
              value={form.owner}
              onChange={handleChange}
              required
              className="w-full rounded-md border border-ink/15 bg-card px-3 py-2 text-ink outline-none focus:border-forest"
              placeholder="e.g. Faridah"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              A note for borrowers
            </label>
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              rows={3}
              className="w-full rounded-md border border-ink/15 bg-card px-3 py-2 text-ink outline-none focus:border-forest"
              placeholder="Anything borrowers should know — condition details, how to reach you, meet-up preference..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-forest text-card font-medium hover:bg-forest2 transition-colors"
          >
            Add to the shelf
          </button>
        </form>
      </section>
    </main>
  );
}
