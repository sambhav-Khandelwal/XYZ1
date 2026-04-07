const products = [
  {
    id: 1,
    title: "Seven Horses Running at Sunrise Premium Canvas Wall Painting",
    price: 2699,
    oldPrice: 6999,
    rating: 4.8,
    reviews: 45,
    theme: "animals",
    room: "living room",
    tags: ["horses", "vastu", "sunrise"],
    featured: true,
    artClass: "art-horses",
    description:
      "A dynamic sunrise composition designed for statement walls and large living-room focal points."
  },
  {
    id: 2,
    title: "Lord Buddha Meditating Statue Canvas Wall Painting",
    price: 2699,
    oldPrice: 6999,
    rating: 4.8,
    reviews: 44,
    theme: "spiritual",
    room: "bedroom",
    tags: ["buddha", "calm", "zen"],
    featured: true,
    artClass: "art-buddha",
    description:
      "A calming spiritual canvas suited for bedrooms, meditation corners, and serene personal spaces."
  },
  {
    id: 3,
    title: "Abstract Colorful Spring Flower Texture Art Canvas Wall Painting",
    price: 2699,
    oldPrice: 6999,
    rating: 4.8,
    reviews: 38,
    theme: "abstract",
    room: "office",
    tags: ["abstract", "texture", "modern"],
    featured: true,
    artClass: "art-abstract",
    description:
      "A modern textured composition built for contemporary interiors and creative workspaces."
  },
  {
    id: 4,
    title: "Divine Luster Painting of Radha Krishna Canvas Wall Painting",
    price: 2699,
    oldPrice: 6499,
    rating: 4.7,
    reviews: 17,
    theme: "spiritual",
    room: "living room",
    tags: ["radha krishna", "divine", "traditional"],
    featured: false,
    artClass: "art-buddha",
    description:
      "Warm spiritual tones and devotional elegance for traditional and festive interiors."
  },
  {
    id: 5,
    title: "Classic Lord Radha Krishna Premium Wall Painting",
    price: 2699,
    oldPrice: 6999,
    rating: 4.9,
    reviews: 23,
    theme: "spiritual",
    room: "living room",
    tags: ["radha krishna", "premium", "classic"],
    featured: false,
    artClass: "art-abstract",
    description:
      "A premium devotional wall piece that pairs well with carved wood, neutrals, and warm décor palettes."
  },
  {
    id: 6,
    title: "Beautiful Golden Flower and Waves Canvas Wall Painting",
    price: 2699,
    oldPrice: 6999,
    rating: 4.8,
    reviews: 27,
    theme: "nature",
    room: "bedroom",
    tags: ["floral", "golden", "elegant"],
    featured: false,
    artClass: "art-abstract",
    description:
      "A soft premium floral-wave composition for elegant bedrooms and refined hospitality spaces."
  },
  {
    id: 7,
    title: "Spiritual Buddha Statue Premium Canvas Wall Painting",
    price: 2699,
    oldPrice: 6499,
    rating: 4.5,
    reviews: 4,
    theme: "spiritual",
    room: "bedroom",
    tags: ["buddha", "spiritual", "premium"],
    featured: false,
    artClass: "art-buddha",
    description:
      "A more intimate spiritual composition for quiet walls, studios, and wellness-inspired rooms."
  },
  {
    id: 8,
    title: "Beautiful Seven Running Horses Canvas Big Wall Painting",
    price: 2699,
    oldPrice: 6999,
    rating: 4.8,
    reviews: 39,
    theme: "animals",
    room: "office",
    tags: ["horses", "energy", "large"],
    featured: true,
    artClass: "art-horses",
    description:
      "A large-format horse artwork with strong energy, perfect for offices, receptions, and statement walls."
  }
];

const state = {
  search: "",
  theme: "all",
  room: "all",
  price: "all",
  sort: "featured",
  chip: "all",
  wishlist: new Set()
};

const productGrid = document.getElementById("productGrid");
const bestSellerRow = document.getElementById("bestSellerRow");
const resultsText = document.getElementById("resultsText");
const emptyState = document.getElementById("emptyState");
const wishlistCount = document.getElementById("wishlistCount");
const quickViewModal = document.getElementById("quickViewModal");

const formatPrice = (price) => `₹ ${price.toLocaleString("en-IN")}`;

function getFilteredProducts() {
  let filtered = [...products];

  if (state.search) {
    const q = state.search.toLowerCase();
    filtered = filtered.filter((product) => {
      return (
        product.title.toLowerCase().includes(q) ||
        product.tags.join(" ").toLowerCase().includes(q) ||
        product.room.toLowerCase().includes(q) ||
        product.theme.toLowerCase().includes(q)
      );
    });
  }

  if (state.theme !== "all") {
    filtered = filtered.filter((product) => product.theme === state.theme);
  }

  if (state.room !== "all") {
    filtered = filtered.filter((product) => product.room === state.room);
  }

  if (state.price === "under2700") {
    filtered = filtered.filter((product) => product.price < 2700);
  } else if (state.price === "under3000") {
    filtered = filtered.filter((product) => product.price < 3000);
  } else if (state.price === "premium") {
    filtered = filtered.filter((product) => product.price >= 3000);
  }

  if (state.chip !== "all") {
    filtered = filtered.filter((product) =>
      product.title.toLowerCase().includes(state.chip) ||
      product.tags.join(" ").toLowerCase().includes(state.chip)
    );
  }

  switch (state.sort) {
    case "priceLow":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "priceHigh":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filtered.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    default:
      filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return filtered;
}

function productCard(product) {
  const saved = state.wishlist.has(product.id);
  return `
    <article class="product-card">
      <div class="product-art-wrap">
        <div class="product-art ${product.artClass}"></div>
      </div>
      <div class="product-body">
        <div class="badge-row">
          <span class="badge">${product.theme}</span>
          <span class="badge">${product.room}</span>
        </div>
        <h3 class="product-title">${product.title}</h3>
        <div class="price-block">
          <strong>${formatPrice(product.price)}</strong>
          <span>${formatPrice(product.oldPrice)}</span>
        </div>
        <div class="rating-row">
          <span><strong>${product.rating}</strong> ★</span>
          <span>${product.reviews} reviews</span>
        </div>
        <div class="product-card-footer">
          <div class="product-actions">
            <button class="action-btn primary" data-quick-view="${product.id}">Quick view</button>
            <button class="action-btn ${saved ? "saved" : ""}" data-save="${product.id}">
              ${saved ? "♥" : "♡"}
            </button>
          </div>
          <button class="action-btn">Add</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const filtered = getFilteredProducts();

  productGrid.innerHTML = filtered.map(productCard).join("");
  resultsText.textContent = `Showing ${filtered.length} painting${filtered.length === 1 ? "" : "s"}`;
  emptyState.classList.toggle("hidden", filtered.length > 0);

  const bestSellers = [...products]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, 4);

  bestSellerRow.innerHTML = bestSellers.map(productCard).join("");
  wishlistCount.textContent = state.wishlist.size;
}

function openQuickView(id) {
  const product = products.find((item) => item.id === Number(id));
  if (!product) return;

  document.getElementById("modalTitle").textContent = product.title;
  document.getElementById("modalRating").textContent = `${product.rating} ★ • ${product.reviews} reviews`;
  document.getElementById("modalRoom").textContent = product.room;
  document.getElementById("modalTheme").textContent = product.theme;
  document.getElementById("modalPrice").textContent = formatPrice(product.price);
  document.getElementById("modalOldPrice").textContent = formatPrice(product.oldPrice);
  document.getElementById("modalDescription").textContent = product.description;

  const art = document.getElementById("quickViewArt");
  art.className = `quick-view-art ${product.artClass}`;

  const modalWishlistBtn = document.getElementById("modalWishlistBtn");
  modalWishlistBtn.dataset.save = product.id;
  modalWishlistBtn.textContent = state.wishlist.has(product.id) ? "Saved" : "Save";

  quickViewModal.showModal();
}

function toggleWishlist(id) {
  const productId = Number(id);
  if (state.wishlist.has(productId)) {
    state.wishlist.delete(productId);
  } else {
    state.wishlist.add(productId);
  }
  renderProducts();
}

function resetFilters() {
  state.search = "";
  state.theme = "all";
  state.room = "all";
  state.price = "all";
  state.sort = "featured";
  state.chip = "all";

  document.getElementById("searchInput").value = "";
  document.getElementById("themeFilter").value = "all";
  document.getElementById("roomFilter").value = "all";
  document.getElementById("priceFilter").value = "all";
  document.getElementById("sortFilter").value = "featured";

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.chip === "all");
  });

  renderProducts();
}

document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchBar").classList.toggle("hidden");
  document.getElementById("searchInput").focus();
});

document.getElementById("searchInput").addEventListener("input", (event) => {
  state.search = event.target.value.trim();
  renderProducts();
});

document.getElementById("themeFilter").addEventListener("change", (event) => {
  state.theme = event.target.value;
  renderProducts();
});

document.getElementById("roomFilter").addEventListener("change", (event) => {
  state.room = event.target.value;
  renderProducts();
});

document.getElementById("priceFilter").addEventListener("change", (event) => {
  state.price = event.target.value;
  renderProducts();
});

document.getElementById("sortFilter").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

document.getElementById("themeChips").addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  state.chip = chip.dataset.chip;
  document.querySelectorAll(".chip").forEach((item) => item.classList.remove("active"));
  chip.classList.add("active");
  renderProducts();
});

document.getElementById("resetFilters").addEventListener("click", resetFilters);

document.addEventListener("click", (event) => {
  const quickViewBtn = event.target.closest("[data-quick-view]");
  const saveBtn = event.target.closest("[data-save]");

  if (quickViewBtn) {
    openQuickView(quickViewBtn.dataset.quickView);
  }

  if (saveBtn) {
    toggleWishlist(saveBtn.dataset.save);
    if (quickViewModal.open) {
      const productId = Number(saveBtn.dataset.save);
      document.getElementById("modalWishlistBtn").textContent = state.wishlist.has(productId)
        ? "Saved"
        : "Save";
    }
  }
});

document.getElementById("closeModal").addEventListener("click", () => quickViewModal.close());
quickViewModal.addEventListener("click", (event) => {
  const rect = quickViewModal.getBoundingClientRect();
  const isInDialog =
    rect.top <= event.clientY &&
    event.clientY <= rect.top + rect.height &&
    rect.left <= event.clientX &&
    event.clientX <= rect.left + rect.width;
  if (!isInDialog) quickViewModal.close();
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("mobileDrawer").classList.add("open");
});

document.getElementById("closeDrawer").addEventListener("click", () => {
  document.getElementById("mobileDrawer").classList.remove("open");
});

document.getElementById("mobileDrawer").addEventListener("click", (event) => {
  if (event.target.id === "mobileDrawer") {
    event.currentTarget.classList.remove("open");
  }
});

document.getElementById("filterToggle").addEventListener("click", () => {
  document.getElementById("filtersPanel").classList.toggle("open");
});

renderProducts();
