import { Book } from "./book";

export class ReadingList {
  #books: Book[] = [];

  add(book: Book): boolean {
    if (
      this.#books.some(
        (bookFromList) =>
          bookFromList.title === book.title &&
          bookFromList.author === book.author,
      )
    ) {
      return false;
    }
    this.#books.push(book);
    return true;
  }

  remove(book: Book): void {
    this.#books = this.#books.filter(
      (bookFromList) => (bookFromList !== book),
    );
  }

  unread(): Book[] {
    return this.#books.filter((book) => !book.isRead);
  }

  all(): Book[] {
    return [...this.#books];
  }
}
