const grid = document.getElementById("products-grid");

PRODUCTS.forEach((product, index) => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.style.animationDelay = `${index * 0.15}s`;

  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="product-info">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <span>${product.price}</span>
    </div>
  `;

  grid.appendChild(card);
});
