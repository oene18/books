import { Book } from "./book";
import { searchBooks } from "./api";
import "./style.css";
import { getElement } from "./dom";

const form = getElement<HTMLFormElement>("#search-form");
const input = getElement<HTMLInputElement>("#search-input");
const resultList = getElement<HTMLUListElement>("#results");
const statusText = getElement<HTMLParagraphElement>("#status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusText.textContent = "Searching...";
  resultList.replaceChildren();

  try {
    const results = await searchBooks(input.value);
    const books = results.map((result) => Book.fromSearchResult(result));
    if (books.length === 0) {
      statusText.textContent = "No books found";
      return;
    }
    statusText.textContent = `${books.length} books found`;
    resultList.replaceChildren(...books.map((book) => makeBookItem(book)));
  } catch (error) {
    statusText.textContent = "Something went wrong. Please try again.";
    console.error(error);
  }
});

function makeBookItem(book: Book): HTMLLIElement {
  const item = document.createElement("li");
  item.textContent = book.describe();
  return item;
}
