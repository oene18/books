export class Book {
  title: string;
  author: string;
  year: number;
  isRead: boolean;

  constructor(title: string, author: string, year: number, isRead: boolean) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.isRead = isRead;
  }

  describe(): string {
    return `${this.title} by ${this.author} (${this.year}) - ${this.isRead ? "read" : "not read yet"}`;
  }

  markAsRead(): void {
    this.isRead = true;
  }
}
