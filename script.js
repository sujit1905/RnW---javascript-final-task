let products = JSON.parse(localStorage.getItem("products")) || [];
let editId = null;

displayProducts();
loadCategories();

/* Add Product */
function addProduct() {
  const title = document.getElementById("title").value.trim();
  const price = document.getElementById("price").value;
  const image = document.getElementById("image").value.trim();
  const category = document.getElementById("category").value.trim();

  if (title === "" || price === "") {
    alert("Title and Price are required");
    return;
  }

  if (editId) {
    products = products.map((p) =>
      p.id === editId ? { ...p, title, price, image, category } : p
    );
    editId = null;
  } else {
    const product = {
      id: Date.now(),
      title,
      price,
      image,
      category,
    };
    products.push(product);
  }

  saveAndRefresh();
  clearInputs();
}

/* Display Products */
function displayProducts(list = products) {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  list.forEach((product) => {
    productList.innerHTML += `
      <div class="product">
        <img src="${product.image || "https://via.placeholder.com/150"}">
        <h3>${product.title}</h3>
        <p>₹ ${product.price}</p>
        <p><b>${product.category}</b></p>
        <div class="actions">
          <button onclick="editProduct(${product.id})">Edit</button>
          <button onclick="deleteProduct(${product.id})">Delete</button>
        </div>
      </div>
    `;
  });
}

/* Edit Product */
function editProduct(id) {
  const product = products.find((p) => p.id === id);
  document.getElementById("title").value = product.title;
  document.getElementById("price").value = product.price;
  document.getElementById("image").value = product.image;
  document.getElementById("category").value = product.category;
  editId = id;
}

/* Delete Product */
function deleteProduct(id) {
  products = products.filter((p) => p.id !== id);
  saveAndRefresh();
}

/* Search */
function searchProduct() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(value)
  );
  displayProducts(filtered);
}

/* Sort */
function sortProducts(type) {
  let sorted = [...products];
  if (type === "low") sorted.sort((a, b) => a.price - b.price);
  if (type === "high") sorted.sort((a, b) => b.price - a.price);
  displayProducts(sorted);
}

/* Filter */
function filterProducts(category) {
  if (!category) {
    displayProducts();
    return;
  }
  const filtered = products.filter((p) => p.category === category);
  displayProducts(filtered);
}

/* Load Categories */
function loadCategories() {
  const select = document.querySelector("select:last-child");
  const categories = [...new Set(products.map((p) => p.category))];
  select.innerHTML = `<option value="">All</option>`;
  categories.forEach((cat) => {
    select.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
}

/* Helpers */
function saveAndRefresh() {
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
  loadCategories();
}

function clearInputs() {
  document.getElementById("title").value = "";
  document.getElementById("price").value = "";
  document.getElementById("image").value = "";
  document.getElementById("category").value = "";
}
