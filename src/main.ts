import { Book } from "./book";
import { searchBooks } from "./api";
import { ReadingList } from "./reading-list";
import "./style.css";
import { getElement } from "./dom";
import { saveBooks, loadBooks } from "./storage";

const form = getElement<HTMLFormElement>("#search-form");
const input = getElement<HTMLInputElement>("#search-input");
const resultList = getElement<HTMLUListElement>("#results");
const statusText = getElement<HTMLParagraphElement>("#status");
const readingListElement = getElement<HTMLUListElement>("#reading-list");
const readingList = new ReadingList();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  search(input.value.trim());
});

let timer: number | undefined;

input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    search(input.value.trim());
  }, 400);
});

let currentSearch: AbortController | undefined;

async function search(query: string): Promise<void> {
  currentSearch?.abort();
  const controller = new AbortController();
  currentSearch = controller;

  resultList.replaceChildren();
  if (query.length < 3) {
    statusText.textContent = "";
    return;
  }

  statusText.textContent = "Searching...";
  try {
    const results = await searchBooks(query, controller.signal);
    const books = results.map((result) => Book.fromSearchResult(result));
    if (books.length === 0) {
      statusText.textContent = "No books found";
      return;
    }
    statusText.textContent = `${books.length} books found`;
    resultList.replaceChildren(...books.map((book) => makeBookItem(book)));
  } catch (error) {
    if (controller.signal.aborted) return;
    statusText.textContent = "Something went wrong. Please try again.";
    console.error(error);
  }
}

function makeBookItem(book: Book): HTMLLIElement {
  const item = document.createElement("li");
  item.textContent = book.describe();
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.textContent = "Add";
  addButton.addEventListener("click", () => {
    const added = readingList.add(book);
    if (added) {
      statusText.textContent = `${book.title} added to your list`;
      updateReadingList();
    } else {
      statusText.textContent = `${book.title} is already in your list`;
    }
  });
  item.append(addButton);
  addCover(item, book);
  return item;
}

function renderReadingList(): void {
  readingListElement.replaceChildren(
    ...readingList.all().map((book) => {
      const listItem = document.createElement("li");
      listItem.textContent = book.describe();
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.textContent = "Remove";
      removeButton.addEventListener("click", () => {
        readingList.remove(book);
        updateReadingList();
      });
      listItem.append(removeButton);
      if (!book.isRead) {
        const readButton = document.createElement("button");
        readButton.type = "button";
        readButton.textContent = "Mark as read";
        readButton.addEventListener("click", () => {
          book.markAsRead();
          updateReadingList();
        });
        listItem.append(readButton);
      }
      addCover(listItem, book);
      return listItem;
    }),
  );
}

function updateReadingList(): void {
  saveBooks(readingList.all());
  renderReadingList();
}

function addCover(item: HTMLLIElement, book: Book): void {
  if (!book.coverUrl) return;
  const cover = document.createElement("img");
  cover.src = book.coverUrl;
  cover.alt = "";
  cover.className = "cover";
  item.prepend(cover);
}

for (const book of loadBooks()) {
  readingList.add(book);
}
renderReadingList();
