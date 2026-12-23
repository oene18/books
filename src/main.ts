import { Book } from "./book";
import { searchBooks } from "./api";
import "./style.css";
import { getElement } from "./dom";

const form = getElement<HTMLFormElement>("#search-form");
const input = getElement<HTMLInputElement>("#search-input");
const resultList = getElement<HTMLDataListElement>("#results");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const results = await searchBooks(input.value);
  const books = results.map((result) => Book.fromSearchResult(result));
  resultList.replaceChildren(...books.map((book) => makeBookItem(book)));
});

function makeBookItem(book: Book): HTMLLIElement {
  const item = document.createElement("li");
  item.textContent = book.describe();
  return item;
}
