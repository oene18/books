import { Book } from "./book";
import { ReadingList } from "./reading-list";
import { searchBooks } from "./api";
import "./style.css";

const discovery = new Book(
  "De ontdekking van de hemel",
  "Harry Mulisch",
  1992,
  true,
);
const havelaar = new Book("Max Havelaar", "Multatuli", 1860, false);
const readingList = new ReadingList();
readingList.add(discovery);
readingList.add(havelaar);

console.log(readingList.unread().length);
havelaar.markAsRead();
console.log(readingList.unread().length);

const results = await searchBooks("max havelaar");
const books = results.map((result) => Book.fromSearchResult(result));
for (const book of books) {
  console.log(book.describe());
}
