const products = [
  { name: "Smartphone", category: "Electronics", price: 15000, rating: 4.5, img: "./phone.jpeg" },
  { name: "T-Shirt", category: "Clothing", price: 500, rating: 4.2, img: "./tshirt.avif" },
  { name: "Laptop", category: "Electronics", price: 55000, rating: 4.8, img: "./laptop.jpeg" },
  { name: "Novel Book", category: "Books", price: 300, rating: 4.0, img: "./book.jpeg" },
  { name: "Jeans", category: "Clothing", price: 1200, rating: 4.3, img: "./jeans.jpeg" },
  { name: "Headphones", category: "Electronics", price: 2500, rating: 4.6, img: "headphones.jpeg" },
  { name: "Shoes", category: "Clothing", price: 2200, rating: 4.1, img: "shoes.jpeg" }
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const sortOptions = document.getElementById("sortOptions");
const searchBar = document.getElementById("searchBar");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

// Display products
function displayProducts(items) {
  productList.innerHTML = "";
  if (items.length === 0) {
    productList.innerHTML = "<p>No products found.</p>";
    return;
  }

  items.forEach(p => {
    productList.innerHTML += `
      <div class="product-card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <p>⭐ ${p.rating}</p>
        <p><em>${p.category}</em></p>
      </div>
    `;
  });
}

// Filtering & Sorting Logic
function filterAndSort() {
  let filtered = [...products];

  // Search
  const searchText = searchBar.value.toLowerCase();
  filtered = filtered.filter(p => p.name.toLowerCase().includes(searchText));

  // Category filter
  const selectedCategory = categoryFilter.value;
  if (selectedCategory !== "all") {
    filtered = filtered.filter(p => p.category === selectedCategory);
  }

  // Price filter
  const maxPrice = parseInt(priceRange.value);
  filtered = filtered.filter(p => p.price <= maxPrice);

  // Sorting
  if (sortOptions.value === "priceLowHigh") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOptions.value === "priceHighLow") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortOptions.value === "ratingHighLow") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  displayProducts(filtered);
}

// Event Listeners
categoryFilter.addEventListener("change", filterAndSort);
sortOptions.addEventListener("change", filterAndSort);
searchBar.addEventListener("input", filterAndSort);
priceRange.addEventListener("input", () => {
  priceValue.textContent = priceRange.value;
  filterAndSort();
});

// Initial load
displayProducts(products);
