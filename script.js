document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("year").textContent = new Date().getFullYear();

function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to your cart!");
}

function buyNow(name, price) {
  addToCart(name, price);
  alert("Proceeding to checkout...");
}

function setImage(el) {
  document.getElementById("mainImage").src = el.src;
  const zoomBox = document.getElementById("zoomBox");
  zoomBox.style.backgroundImage = `url(${el.src})`;
}

// ZOOM FEATURE
const mainImage = document.getElementById("mainImage");
const zoomBox = document.getElementById("zoomBox");

if (mainImage) {
  mainImage.addEventListener("mousemove", e => {
    zoomBox.style.display = "block";
    const x = e.offsetX / mainImage.offsetWidth * 100;
    const y = e.offsetY / mainImage.offsetHeight * 100;
    zoomBox.style.backgroundPosition = `${x}% ${y}%`;
  });

  mainImage.addEventListener("mouseleave", () => {
    zoomBox.style.display = "none";
  });

  zoomBox.style.backgroundImage = `url(${mainImage.src})`;
}

// ---------------- CART PAGE ----------------
function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItems = document.getElementById("cartItems");
  const totalPrice = document.getElementById("totalPrice");

  if (!cartItems) return; // If not on cart page, skip

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>₹${item.price}</td>
      <td><button onclick="removeItem(${index})">✖</button></td>
    `;
    cartItems.appendChild(row);
  });

  totalPrice.textContent = total;
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function checkout() {
  alert("Proceeding to checkout — this can be linked to Instagram or payment page later!");
  // Example: window.location.href = 'https://www.instagram.com/yourshop';
}

// Auto-load when cart.html opens
window.addEventListener("DOMContentLoaded", loadCart);

// ---------------- CART FUNCTIONS ----------------

// Called when user clicks "Add to Cart"
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart!`);
}

// Update number on 🛍️ icon
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = document.getElementById("cartCount");
  if (cartCount) cartCount.textContent = cart.length;
}

// Auto-update icon on load
window.addEventListener("DOMContentLoaded", updateCartCount);

