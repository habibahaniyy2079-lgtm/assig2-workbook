
import { items } from "./items.js";

export function renderItems(list) {
  const productList = document.querySelector("#list");

  // Remove the old items
  productList.innerHTML = "";

  // Create a new list item for each product
  list.forEach(item => {
    const li = document.createElement("li");

    li.classList.add("listing");
    li.textContent = item.name;

    productList.append(li);
  });
}

export function matching() {
  return items.filter(item => item.inStock === true);
}

export function start() {
  // Display all items first
  renderItems(items);

  // Filter items when the button is clicked
  const button = document.querySelector("#run-filter");

  button.addEventListener("click", () => {
    renderItems(matching());
  });
}


