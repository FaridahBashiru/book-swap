const STORAGE_KEY = "book-swap-books";

export const SEED_BOOKS = [
  {
    id: "seed-1",
    title: "Half of a Yellow Sun",
    author: "Chimamanda Ngozi Adichie",
    condition: "Good",
    owner: "Amaka",
    note: "A little worn but all pages intact. Happy to meet up on campus.",
    spine: "forest",
  },
  {
    id: "seed-2",
    title: "The Alchemist",
    author: "Paulo Coelho",
    condition: "Like new",
    owner: "Tobi",
    note: "Read it once, taking great care of my books!",
    spine: "gold",
  },
  {
    id: "seed-3",
    title: "Purple Hibiscus",
    author: "Chimamanda Ngozi Adichie",
    condition: "Fair",
    owner: "Faridah",
    note: "Some highlighting inside, still very readable.",
    spine: "rust",
  },
];

export function getAllBooks() {
  if (typeof window === "undefined") return SEED_BOOKS;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const added = stored ? JSON.parse(stored) : [];
    return [...added, ...SEED_BOOKS];
  } catch {
    return SEED_BOOKS;
  }
}

export function addBook(book) {
  if (typeof window === "undefined") return;
  const spines = ["forest", "gold", "rust"];
  const newBook = {
    ...book,
    id: `book-${Date.now()}`,
    spine: spines[Math.floor(Math.random() * spines.length)],
  };
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const added = stored ? JSON.parse(stored) : [];
    added.unshift(newBook);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(added));
  } catch {
    // storage unavailable, silently skip
  }
}
