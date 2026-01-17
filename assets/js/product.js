
const products = [
  {
    name: "Ethiopian Sunrise Roast",
    description: "Floral aroma with bright citrus and tea-like finish",
    price: 19.99,
    type: "coffee",
    image: "assets/Images/home-img.jpeg",
    alt: "Ethiopian Sunrise Roast",
  },
  {
    name: "Colombian Gold Reserve",
    description: "Smooth body with caramel sweetness and nutty notes",
    price: 17.49,
    type: "coffee",
    image: "assets/Images/Home_coffee.jpg",
    alt: "Colombian Gold Reserve",
  },
  {
    name: "Guatemala Antigua Dark",
    description: "Bold cocoa flavors with smoky undertones",
    price: 18.25,
    type: "coffee",
    image: "assets/Images/download (3).jpg",
    alt: "Guatemala Antigua Dark",
  },
  {
    name: "Brazilian Santos Classic",
    description: "Low acidity with chocolate and toasted nut flavors",
    price: 15.99,
    type: "coffee",
    image: "assets/Images/download (3).jpg",
    alt: "Brazilian Santos Classic",
  },
  {
    name: "Kenyan Highlands AA",
    description: "Bright acidity with berry and wine-like notes",
    price: 20.49,
    type: "coffee",
    image: "assets/Images/Cofee Bean.jpg",
    alt: "Kenyan Highlands AA",
  },
  {
    name: "House Espresso Blend",
    description: "Rich crema with deep chocolate intensity",
    price: 16.49,
    type: "coffee",
    image: "assets/Images/Cart7.jpg",
    alt: "House Espresso Blend",
  },
  {
    name: "Midnight French Roast",
    description: "Dark roasted with bold smoky character",
    price: 15.75,
    type: "coffee",
    image: "assets/Images/Cart6.jpg",
    alt: "Midnight French Roast",
  },
  {
    name: "Caramel Mocha Fusion",
    description: "Sweet caramel balanced with smooth cocoa notes",
    price: 17.99,
    type: "coffee",
    image: "assets/Images/Cart5.jpg",
    alt: "Caramel Mocha Fusion",
  },
  {
    name: "Hazelnut Cream Roast",
    description: "Nutty aroma with smooth creamy finish",
    price: 16.75,
    type: "coffee",
    image: "assets/Images/Cart4.jpg",
    alt: "Hazelnut Cream Roast",
  },
  {
    name: "Classic Cappuccino",
    description: "Velvety foam with rich espresso balance",
    price: 14.99,
    type: "coffee",
    image: "assets/Images/Cappuccino.jpg",
    alt: "Classic Cappuccino",
  },
  {
    name: "Vanilla Bean Cappuccino",
    description: "Smooth vanilla sweetness with creamy espresso",
    price: 15.49,
    type: "coffee",
    image: "assets/Images/Cappuccino.jpg",
    alt: "Vanilla Bean Cappuccino",
  },
  {
    name: "Signature House Blend",
    description: "Balanced flavor profile crafted for everyday enjoyment",
    price: 13.49,
    type: "coffee",
    image: "assets/Images/about-img.jpeg",
    alt: "Signature House Blend",
  },
];

  const productGrid = document.getElementById("productGrid");

  function renderProducts(items) {
    productGrid.innerHTML = "";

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

      productGrid.appendChild(card);
    });
  }

  renderProducts(products);
