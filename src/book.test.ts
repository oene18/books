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
