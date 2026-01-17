

const catalogue = document.getElementById("coffeeCatalogue");
const searchInput = document.getElementById("coffeeSearch");

function renderCatalogue(items) {
  catalogue.innerHTML = "";

  if (!items.length) {
    catalogue.innerHTML = `<p class="no-results">No coffees found ☕</p>`;
    return;
  }

   items.forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.alt}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <button 
          class="add-to-cart"
          data-product='${JSON.stringify(product)}'
        >
          Add to Cart
        </button>
      `;

       catalogue.appendChild(card);
    });
}

// Animated text search (plugin-style)
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();

  const filtered = products.filter(coffee =>
    coffee.name.toLowerCase().includes(query) ||
    coffee.description.toLowerCase().includes(query) 
  );

  renderCatalogue(filtered);
});

// Initial render
renderCatalogue(products);

