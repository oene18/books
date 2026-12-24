import type { SearchResult } from "./api";

export type BookData = {
  title: string;
  author: string;
  year?: number;
  isRead: boolean;
  coverId?: number;
};

export class Book implements BookData {
  title: string;
  author: string;
  year: number | undefined;
  isRead: boolean;
  coverId: number | undefined;

  constructor(
    title: string,
    author: string,
    year: number | undefined,
    isRead: boolean,
    coverId?: number,
  ) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.isRead = isRead;
    this.coverId = coverId;
  }

  static fromSearchResult(result: SearchResult): Book {
    return new Book(
      result.title,
      result.author_name ? result.author_name[0] : "unknown",
      result.first_publish_year,
      false,
      result.cover_i,
    );
  }

  static fromBookData(data: BookData): Book {
    return new Book(
      data.title,
      data.author,
      data.year,
      data.isRead,
      data.coverId,
    );
  }

  get coverUrl(): string | undefined {
    if (this.coverId === undefined) return undefined;
    return `https://covers.openlibrary.org/b/id/${this.coverId}-S.jpg`;
  }

  describe(): string {
    return `${this.title} by ${this.author} (${this.year ? this.year : "year unknown"}) - ${this.isRead ? "read" : "not read yet"}`;
  }

  markAsRead(): void {
    this.isRead = true;
  }
}
