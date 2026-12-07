
// APNE PRODUCTS YAHAN ADD KARO

const products = [
  {
    name: "Modern Table Lamp",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    description: "Beautiful modern lamp for your home."
  },
  {
    name: "Home Decor",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600",
    description: "Make your home look beautiful."
  },
  {
    name: "Trending Gadget",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
    description: "A useful gadget for everyday life."
  }
];

const productList = document.getElementById("productList");

products.forEach(product => {
  productList.innerHTML += `
    <div class="product">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <h3>$${product.price.toFixed(2)} CAD</h3>
      <a class="btn" target="_blank"
      href="https://wa.me/14038725190?text=${encodeURIComponent(
        "Hi Bella Cart! I want to order " + product.name +
        " for $" + product.price
      )}">
      ORDER NOW
      </a>
    </div>
  `;
});
