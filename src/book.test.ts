import { expect, test } from "vitest";
import { Book } from "./book";

test("description without year", () => {
  const book = new Book(
    "A book without a year",
    "some author",
    undefined,
    false,
  );
  const description = book.describe();

  expect(description).toBe(
    "A book without a year by some author (year unknown) - not read yet",
  );
});
test("keeps all data after saving and loading", () => {
  const book = new Book("Max Havelaar", "Multatuli", 1860, true, 4270871);
  const restored = Book.fromBookData(JSON.parse(JSON.stringify(book)));

  expect(restored).toEqual(book);
});

test("undefined cover", () => {
  const bookWithoutCover = new Book("Max Havelaar", "Multatuli", 1860, true);
  expect(bookWithoutCover.coverUrl).toBeUndefined();
});
