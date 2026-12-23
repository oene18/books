import { Book, type BookData } from "./book";
const STORAGE_KEY = "readingList";

export function saveBooks(books: Book[]): void {
  // store books as JSON text in localStorage, under STORAGE_KEY
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

export function loadBooks(): Book[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];
  const data: BookData[] = JSON.parse(saved);
  return data.map((book) => {
    return Book.fromBookData(book);
  });
}
