import { expect, test } from "vitest";
import { Book } from "./book";
import { ReadingList } from "./reading-list";

test("adds a book", () => {
  const list = new ReadingList();
  const added = list.add(new Book("Max Havelaar", "Multatuli", 1860, false));

  expect(added).toBe(true);
  expect(list.all().length).toBe(1);
});

test("refuse to duplicate book", () => {
  const list = new ReadingList();
  const added = list.add(new Book("Max Havelaar", "Multatuli", 1860, false));
  const addedAgain = list.add(
    new Book("Max Havelaar", "Multatuli", 1860, false),
  );

  expect(added).toBe(true);
  expect(addedAgain).toBe(false);
  expect(list.all().length).toBe(1);
});
