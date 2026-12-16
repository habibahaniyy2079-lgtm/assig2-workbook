
export function readForm() {
  const name = document.querySelector("#name").value.trim();
  const price = Number(document.querySelector("#price").value);

  return { name, price };
}

export function clearForm() {
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
}

export function renderList(items) {
  const list = document.querySelector("#list");

  // Remove all old cards
  list.innerHTML = "";

  // Create a card for every item
  items.forEach(item => {
    const card = document.createElement("li");
    card.classList.add("card");

    const heading = document.createElement("h3");
    heading.textContent = item.name;

    const priceParagraph = document.createElement("p");
    priceParagraph.classList.add("price");
    priceParagraph.textContent = `${item.price} EGP`;

    card.append(heading, priceParagraph);
    list.append(card);
  });
}

export function wireForm() {
  const form = document.querySelector("#product-form");
  const error = document.querySelector("#error");

  // The array stores our products
  const items = [];

  form.addEventListener("submit", event => {
    // Stop the browser from reloading
    event.preventDefault();

    // Read the form values
    const product = readForm();

    // Check the product name
    if (!product.name) {
      error.textContent = "Give the product a name.";
      return;
    }

    // Check the product price
    if (!product.price || product.price <= 0) {
      error.textContent = "Give the product a price.";
      return;
    }

    // Everything is valid
    error.textContent = "";

    // Add the product to our array
    items.push(product);

    // Redraw the list
    renderList(items);

    // Empty the form
    clearForm();
  });
}
