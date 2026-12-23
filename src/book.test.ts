import { expect, test } from "vitest";
import { Book } from "./book";

test("descripton without year", () => {
  const book = new Book(
    "A book without a year",
    "some auther",
    undefined,
    false,
  );
  const description = book.describe();

  expect(description).toBe(
    "A book without a year by some auther (year unknown) - not read yet",
  );
});
