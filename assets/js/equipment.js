
const equipments = [
  {
    name: "Ethiopian Sunrise Roast",
    description: "Floral aroma with bright citrus and tea-like finish",
    price: 19.99,
    type: "coffee",
    image: "assets/Images/banner/photo-1511920170033-f8396924c348.jpg",
    alt: "Ethiopian Sunrise Roast",
  },
  {
    name: "Breville Smart Grinder",
    description: "Breville Smart Grinder Pro BCG820BSS, Brushed Stainless Steel",
    price: 17.49,
    type: "coffee",
    image: "assets/Images/Breville Smart Grinder Pro BCG820BSS, Brushed Stainless Steel.jpg",
    alt: "Colombian Gold Reserve",
  },
  {
    name: "Guatemala Antigua Dark",
    description: "Bold cocoa flavors with smoky undertones",
    price: 18.25,
    type: "coffee",
    image: "assets/Images/Brewing equipment 2.jpg",
    alt: "Guatemala Antigua Dark",
  },
  {
    name: "Brazilian Santos Classic",
    description: "Low acidity with chocolate and toasted nut flavors",
    price: 15.99,
    type: "coffee",
    image: "assets/Images/Brewing equipment 3.jpg",
    alt: "Brazilian Santos Classic",
  },
  {
    name: "Kenyan Highlands AA",
    description: "Bright acidity with berry and wine-like notes",
    price: 20.49,
    type: "coffee",
    image: "assets/Images/Brewing equipment 3.jpg",
    alt: "Kenyan Highlands AA",
  },
  {
    name: "House Espresso Blend",
    description: "Rich crema with deep chocolate intensity",
    price: 16.49,
    type: "coffee",
    image: "assets/Images/Brewing equipmet 4.jpg",
    alt: "House Espresso Blend",
  },
  {
    name: "Midnight French Roast",
    description: "Dark roasted with bold smoky character",
    price: 15.75,
    type: "coffee",
    image: "assets/Images/Bwewing equipment.jpg",
    alt: "Midnight French Roast",
  },
  {
    name: "Caramel Mocha Fusion",
    description: "Sweet caramel balanced with smooth cocoa notes",
    price: 17.99,
    type: "coffee",
    image: "assets/Images/Chemex Coffee Brewing 101 Essential Tips for a Gourmet Cup (1).jpg",
    alt: "Caramel Mocha Fusion",
  },
  {
    name: "Hazelnut Cream Roast",
    description: "Nutty aroma with smooth creamy finish",
    price: 16.75,
    type: "coffee",
    image: "assets/Images/Manual brew plating idea.jpg",
    alt: "Hazelnut Cream Roast",
  },
  
];

  const equipCatalogue = document.getElementById("equipCatalogue");

  function renderProducts(items) {
    equipCatalogue.innerHTML = "";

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

      equipCatalogue.appendChild(card);
    });
  }




  


const equipSearch = document.getElementById("equipSearch");

function renderEquip(items) {
  equipCatalogue .innerHTML = "";

  if (!items.length) {
    equipCatalogue .innerHTML = `<p class="no-results">No Equipment Found.</p>`;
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

       equipCatalogue .appendChild(card);
    });
}

// Animated text search (plugin-style)
equipSearch.addEventListener("input", () => {
  const query = equipSearch.value.toLowerCase();

  const filtered = equipments .filter(coffee =>
    coffee.name.toLowerCase().includes(query) ||
    coffee.description.toLowerCase().includes(query) 
  );

  renderEquip(filtered);
});

// Initial render
renderEquip(equipments);

