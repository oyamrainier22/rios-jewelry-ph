// Jewelry Product Data
const products = [
  {
    id: 1,
    name: "Solitaire Diamond Ring",
    category: "rings",
    price: 1450,
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Celestial Pearl Pendant",
    category: "necklaces",
    price: 680,
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "18k Gold Sculpted Hoops",
    category: "earrings",
    price: 520,
    image:
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Emerald Eternity Band",
    category: "rings",
    price: 1120,
    image:
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Herringbone Silk Chain",
    category: "necklaces",
    price: 890,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "Teardrop Diamond Studs",
    category: "earrings",
    price: 950,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80",
  },
];

let cart = [];

// DOM Elements
const productGrid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const openCartBtn = document.getElementById("open-cart");
const closeCartBtn = document.getElementById("close-cart");
const checkoutBtn = document.getElementById("checkout-btn");
const newsletterForm = document.getElementById("newsletter-form");

// Render Products
function renderProducts(category = "all") {
  productGrid.innerHTML = "";

  const filtered =
    category === "all"
      ? products
      : products.filter((item) => item.category === category);

  filtered.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <div>
          <span class="product-category">${product.category}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-price">$${product.price.toLocaleString()}</p>
        </div>
        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Bag</button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

// Filter Category Click
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

// Cart Functions
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  cartCount.textContent = totalCount;
  cartTotal.textContent = `$${totalPrice.toLocaleString()}`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Your bag is currently empty.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p>$${item.price.toLocaleString()} &times; ${item.quantity}</p>
        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `,
    )
    .join("");
}

// Drawer Controls
function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Checkout & Newsletter Alerts
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your shopping bag is empty.");
    return;
  }
  alert(
    "Thank you for your order with AURELIA! Proceeding to secure checkout...",
  );
  cart = [];
  updateCartUI();
  closeCart();
});

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert(
    "Welcome to AURELIA. You have been added to our private invitation list.",
  );
  newsletterForm.reset();
});

// Initial Load
renderProducts();
