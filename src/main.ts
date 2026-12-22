import { Book } from "./book";
import "./style.css";

const discovery = new Book(
  "De ontdekking van de hemel",
  "Harry Mulisch",
  1992,
  true,
);
const havelaar = new Book("Max Havelaar", "Multatuli", 1860, false);

console.log(discovery.describe());
console.log(havelaar.describe());
