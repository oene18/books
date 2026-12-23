import type { SearchResult } from "./api";

export class Book {
  title: string;
  author: string;
  year: number | undefined;
  isRead: boolean;

  constructor(title: string, author: string, year: number | undefined, isRead: boolean) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.isRead = isRead;
  }

  static fromSearchResult(result: SearchResult): Book {
    return new Book(
      result.title,
      result.author_name ? result.author_name[0] : "unknown",
      result.first_publish_year,
      false,
    );
  }

  describe(): string {
    return `${this.title} by ${this.author} (${this.year ? this.year : "year unknown"}) - ${this.isRead ? "read" : "not read yet"}`;
  }

  markAsRead(): void {
    this.isRead = true;
  }
}
