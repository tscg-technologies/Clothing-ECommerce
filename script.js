/* ==========================================================================
   E-commerce — Interactive Front-End Storefront Script (Vanilla ES6+)
   All product data, cart, wishlist, and checkout flows are demo-only.
   ========================================================================== */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // Fictional Demo Product Catalog
  // --------------------------------------------------------------------------
  const PRODUCTS = [
    {
      id: "classic-cotton-shirt",
      name: "Classic Cotton Shirt",
      category: "Men's Clothing",
      categories: ["Men's Clothing", "Casual Wear"],
      price: 899,
      originalPrice: 1199,
      discount: "25% OFF",
      rating: 4.8,
      reviews: 142,
      image: "assets/images/product-classic-shirt.webp",
      sizes: ["S", "M", "L", "XL"],
      section: "trending",
      bestSeller: true,
      description: "Breathable combed-cotton tailored shirt in a warm neutral weave, styled for effortless desk-to-dinner layering."
    },
    {
      id: "premium-casual-tshirt",
      name: "Premium Casual T-Shirt",
      category: "Casual Wear",
      categories: ["Casual Wear", "Men's Clothing"],
      price: 599,
      originalPrice: 799,
      discount: "25% OFF",
      rating: 4.7,
      reviews: 198,
      image: "assets/images/product-casual-tshirt.webp",
      sizes: ["S", "M", "L", "XL"],
      section: "trending",
      bestSeller: false,
      description: "Soft-touch jersey crew-neck tee with clean ribbed collar and relaxed everyday drape."
    },
    {
      id: "womens-floral-dress",
      name: "Women's Floral Dress",
      category: "Women's Clothing",
      categories: ["Women's Clothing", "Western Wear"],
      price: 1299,
      originalPrice: 1699,
      discount: "24% OFF",
      rating: 4.9,
      reviews: 164,
      image: "assets/images/product-floral-dress.webp",
      sizes: ["XS", "S", "M", "L"],
      section: "trending",
      bestSeller: true,
      description: "Flowing midi silhouette with subtle botanical tones, cinched waistline, and airy woven finish."
    },
    {
      id: "elegant-ethnic-kurta",
      name: "Elegant Ethnic Kurta",
      category: "Ethnic Wear",
      categories: ["Ethnic Wear", "Women's Clothing", "Men's Clothing"],
      price: 999,
      originalPrice: 1399,
      discount: "29% OFF",
      rating: 4.8,
      reviews: 119,
      image: "assets/images/product-ethnic-kurta.webp",
      sizes: ["S", "M", "L", "XL"],
      section: "trending",
      bestSeller: true,
      description: "Artisanal straight-cut kurta accented with refined tonal placket detailing for festive and daytime gatherings."
    },
    {
      id: "mens-denim-jeans",
      name: "Men's Denim Jeans",
      category: "Men's Clothing",
      categories: ["Men's Clothing", "Western Wear", "Casual Wear"],
      price: 1499,
      originalPrice: 1999,
      discount: "25% OFF",
      rating: 4.6,
      reviews: 108,
      image: "assets/images/product-denim-jeans.webp",
      sizes: ["30", "32", "34", "36"],
      section: "trending",
      bestSeller: false,
      description: "Mid-rise tapered denim crafted with slight comfort stretch and timeless five-pocket construction."
    },
    {
      id: "womens-casual-top",
      name: "Women's Casual Top",
      category: "Casual Wear",
      categories: ["Casual Wear", "Women's Clothing"],
      price: 699,
      originalPrice: 899,
      discount: "22% OFF",
      rating: 4.7,
      reviews: 131,
      image: "assets/images/product-casual-top.webp",
      sizes: ["XS", "S", "M", "L"],
      section: "trending",
      bestSeller: false,
      description: "Lightweight relaxed-fit blouse with soft peach undertones and breathable everyday comfort."
    },
    {
      id: "traditional-wear-set",
      name: "Traditional Wear Set",
      category: "Ethnic Wear",
      categories: ["Ethnic Wear", "Women's Clothing"],
      price: 1799,
      originalPrice: 2399,
      discount: "25% OFF",
      rating: 4.9,
      reviews: 95,
      image: "assets/images/product-traditional-set.webp",
      sizes: ["S", "M", "L", "XL"],
      section: "trending",
      bestSeller: true,
      description: "Coordinated heritage two-piece ensemble with woven border accents and flowing stole."
    },
    {
      id: "everyday-fashion-jacket",
      name: "Everyday Fashion Jacket",
      category: "Western Wear",
      categories: ["Western Wear", "Men's Clothing", "Women's Clothing"],
      price: 1899,
      originalPrice: 2499,
      discount: "24% OFF",
      rating: 4.8,
      reviews: 152,
      image: "assets/images/product-fashion-jacket.webp",
      sizes: ["S", "M", "L", "XL"],
      section: "trending",
      bestSeller: true,
      description: "Structured espresso-brown outer layer with clean lapel geometry and utility welt pockets."
    },
    {
      id: "new-arrival-01",
      name: "Linen Resort Blazer",
      category: "Western Wear",
      categories: ["Western Wear", "Men's Clothing"],
      price: 2199,
      originalPrice: 2799,
      discount: "21% OFF",
      rating: 4.9,
      reviews: 64,
      image: "assets/images/product-new-arrival-01.webp",
      sizes: ["S", "M", "L", "XL"],
      section: "new-arrival",
      bestSeller: false,
      description: "Unstructured linen-blend blazer designed for effortless warm-weather tailoring."
    },
    {
      id: "new-arrival-02",
      name: "Silk Drape Midi Dress",
      category: "Women's Clothing",
      categories: ["Women's Clothing", "Western Wear"],
      price: 1699,
      originalPrice: 2199,
      discount: "23% OFF",
      rating: 4.8,
      reviews: 51,
      image: "assets/images/product-new-arrival-02.webp",
      sizes: ["XS", "S", "M", "L"],
      section: "new-arrival",
      bestSeller: false,
      description: "Fluid bias-cut midi dress in warm peach satin-finish weave for evening occasions."
    },
    {
      id: "new-arrival-03",
      name: "Handloom Tunic Set",
      category: "Ethnic Wear",
      categories: ["Ethnic Wear", "Women's Clothing"],
      price: 1499,
      originalPrice: 1899,
      discount: "21% OFF",
      rating: 4.7,
      reviews: 47,
      image: "assets/images/product-new-arrival-03.webp",
      sizes: ["S", "M", "L", "XL"],
      section: "new-arrival",
      bestSeller: false,
      description: "Relaxed handloom-inspired tunic paired with tapered cotton trousers."
    },
    {
      id: "new-arrival-04",
      name: "Relaxed Chino Trousers",
      category: "Casual Wear",
      categories: ["Casual Wear", "Men's Clothing"],
      price: 1199,
      originalPrice: 1499,
      discount: "20% OFF",
      rating: 4.6,
      reviews: 58,
      image: "assets/images/product-new-arrival-04.webp",
      sizes: ["30", "32", "34", "36"],
      section: "new-arrival",
      bestSeller: false,
      description: "Soft-washed twill chinos in warm sand beige with a clean pleated front."
    },
    {
      id: "new-arrival-05",
      name: "Structured Leather Tote",
      category: "Accessories",
      categories: ["Accessories", "Women's Clothing"],
      price: 1599,
      originalPrice: 1999,
      discount: "20% OFF",
      rating: 4.8,
      reviews: 88,
      image: "assets/images/product-new-arrival-05.webp",
      sizes: ["One Size"],
      section: "new-arrival",
      bestSeller: true,
      description: "Minimalist everyday tote in faux-grain chocolate finish with roomy interior compartments."
    },
    {
      id: "new-arrival-06",
      name: "Poplin Mandarin Shirt",
      category: "Men's Clothing",
      categories: ["Men's Clothing", "Casual Wear"],
      price: 949,
      originalPrice: 1299,
      discount: "27% OFF",
      rating: 4.7,
      reviews: 42,
      image: "assets/images/product-new-arrival-06.webp",
      sizes: ["S", "M", "L", "XL"],
      section: "new-arrival",
      bestSeller: false,
      description: "Crisp cotton poplin shirt featuring a sleek band collar and concealed button placket."
    }
  ];

  const STORAGE_KEYS = {
    cart: "ecommerce_demo_cart_v1",
    wishlist: "ecommerce_demo_wishlist_v1"
  };

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------
  const state = {
    activeCategory: "all", // "all" shows Trending 8; "all-catalog" shows all 14; specific category filters across all 14
    searchQuery: "",
    sortBy: "featured",
    cart: loadStorage(STORAGE_KEYS.cart, []),
    wishlist: loadStorage(STORAGE_KEYS.wishlist, []),
    quickViewProductId: null,
    selectedSize: null
  };

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const dom = {
    trendingGrid: document.getElementById("trending-grid"),
    newArrivalsGrid: document.getElementById("new-arrivals-grid"),
    bestSellersGrid: document.getElementById("best-sellers-grid"),
    catalogStatus: document.getElementById("catalog-status"),
    catalogEmptyState: document.getElementById("catalog-empty-state"),
    categoryPills: document.getElementById("category-filter-pills"),
    catalogSearchInput: document.getElementById("catalog-search-input"),
    catalogSortSelect: document.getElementById("catalog-sort-select"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    viewAllProductsBtn: document.getElementById("view-all-products-btn"),

    // Header & Search
    headerSearchToggle: document.getElementById("header-search-toggle"),
    headerSearchBar: document.getElementById("header-search-bar"),
    headerSearchForm: document.getElementById("header-search-form"),
    headerSearchInput: document.getElementById("header-search-input"),
    headerSearchClose: document.getElementById("header-search-close"),

    // Mobile Nav
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    mobileMenuClose: document.getElementById("mobile-menu-close"),
    mobileNavBackdrop: document.getElementById("mobile-nav-backdrop"),
    mobileNavDrawer: document.getElementById("mobile-nav-drawer"),
    mobileSearchForm: document.getElementById("mobile-search-form"),
    mobileSearchInput: document.getElementById("mobile-search-input"),
    mobileCartBtn: document.getElementById("mobile-cart-btn"),
    mobileWishlistBtn: document.getElementById("mobile-wishlist-btn"),

    // Badges
    cartCount: document.getElementById("cart-count"),
    wishlistCount: document.getElementById("wishlist-count"),
    mobileCartCount: document.getElementById("mobile-cart-count"),
    mobileWishlistCount: document.getElementById("mobile-wishlist-count"),
    accountCartCount: document.getElementById("account-cart-count"),
    accountWishlistCount: document.getElementById("account-wishlist-count"),

    // Cart Drawer
    cartOpenBtn: document.getElementById("cart-open-btn"),
    cartCloseBtn: document.getElementById("cart-close-btn"),
    cartBackdrop: document.getElementById("cart-backdrop"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartItemsContainer: document.getElementById("cart-items-container"),
    cartFooter: document.getElementById("cart-footer"),
    cartSummaryQty: document.getElementById("cart-summary-qty"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartTotal: document.getElementById("cart-total"),
    openCheckoutBtn: document.getElementById("open-checkout-btn"),
    clearCartBtn: document.getElementById("clear-cart-btn"),

    // Wishlist Drawer
    wishlistOpenBtn: document.getElementById("wishlist-open-btn"),
    wishlistCloseBtn: document.getElementById("wishlist-close-btn"),
    wishlistBackdrop: document.getElementById("wishlist-backdrop"),
    wishlistDrawer: document.getElementById("wishlist-drawer"),
    wishlistItemsContainer: document.getElementById("wishlist-items-container"),

    // Modals
    quickViewBackdrop: document.getElementById("quick-view-backdrop"),
    quickViewClose: document.getElementById("quick-view-close"),
    quickViewContent: document.getElementById("quick-view-content"),

    checkoutBackdrop: document.getElementById("checkout-backdrop"),
    checkoutClose: document.getElementById("checkout-close"),
    checkoutBody: document.getElementById("checkout-body"),
    checkoutForm: document.getElementById("checkout-form"),
    checkoutOrderSummary: document.getElementById("checkout-order-summary"),
    checkoutFeedback: document.getElementById("checkout-feedback"),
    checkoutConfirmation: document.getElementById("checkout-confirmation"),

    accountOpenBtn: document.getElementById("account-open-btn"),
    accountBackdrop: document.getElementById("account-backdrop"),
    accountClose: document.getElementById("account-close"),
    accountViewWishlist: document.getElementById("account-view-wishlist"),
    accountViewCart: document.getElementById("account-view-cart"),

    // Forms & FAQ
    newsletterForm: document.getElementById("newsletter-form"),
    newsletterEmail: document.getElementById("newsletter-email"),
    newsletterFeedback: document.getElementById("newsletter-feedback"),
    contactForm: document.getElementById("contact-form"),
    contactFeedback: document.getElementById("contact-feedback"),
    faqList: document.getElementById("faq-list"),
    toast: document.getElementById("toast")
  };

  // --------------------------------------------------------------------------
  // Utilities
  // --------------------------------------------------------------------------
  const priceFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  function formatPrice(amount) {
    return priceFormatter.format(amount);
  }

  function loadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function findProduct(productId) {
    return PRODUCTS.find((item) => item.id === productId) || null;
  }

  function isInWishlist(productId) {
    return state.wishlist.includes(productId);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  let toastTimer = null;
  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      dom.toast.hidden = true;
    }, 2800);
  }

  function attachImageFallbacks(root = document) {
    const images = root.querySelectorAll(".media-frame img");
    images.forEach((img) => {
      if (img.dataset.fallbackBound === "true") return;
      img.dataset.fallbackBound = "true";
      img.addEventListener("error", () => {
        const frame = img.closest(".media-frame");
        if (frame) frame.classList.add("is-missing");
      });
      if (img.complete && img.naturalWidth === 0) {
        const frame = img.closest(".media-frame");
        if (frame) frame.classList.add("is-missing");
      }
    });
  }

  // --------------------------------------------------------------------------
  // Rendering Products
  // --------------------------------------------------------------------------
  function createProductCardMarkup(product) {
    const wishlisted = isInWishlist(product.id);
    return `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="product-media">
          <div class="media-frame media-product" data-placeholder-label="${escapeHtml(product.name)}">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.name)} - ${escapeHtml(product.category)} collection"
              loading="lazy"
              width="1376"
              height="768"
            >
            <div class="media-fallback" aria-hidden="true">
              <span class="media-fallback-tag">${escapeHtml(product.category)}</span>
              <span class="media-fallback-title">${escapeHtml(product.name)}</span>
            </div>
          </div>
        </div>

        <div class="product-body">
          <div class="product-meta-top">
            <span class="product-category-label">${escapeHtml(product.category)}</span>
            <span class="product-rating" aria-label="Rated ${product.rating} out of 5 from ${product.reviews} demo reviews">
              <span class="rating-star" aria-hidden="true">&#9733;</span>
              <span>${product.rating.toFixed(1)} (${product.reviews})</span>
            </span>
          </div>

          <h3 class="product-title">${escapeHtml(product.name)}</h3>

          <div class="product-pricing">
            <span class="product-price">${formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="product-original-price">${formatPrice(product.originalPrice)}</span>` : ""}
            ${product.discount ? `<span class="discount-badge-inline">${escapeHtml(product.discount)}</span>` : ""}
          </div>

          <div class="product-card-actions">
            <button
              type="button"
              class="btn btn-primary product-add-btn"
              data-action="add-to-cart"
              data-product-id="${escapeHtml(product.id)}"
            >
              Add to Cart
            </button>
            <button
              type="button"
              class="btn btn-secondary btn-sm product-quick-btn"
              data-action="quick-view"
              data-product-id="${escapeHtml(product.id)}"
            >
              Quick View
            </button>
            <button
              type="button"
              class="wishlist-card-btn ${wishlisted ? "is-active" : ""}"
              data-action="toggle-wishlist"
              data-product-id="${escapeHtml(product.id)}"
              aria-label="${wishlisted ? "Remove from wishlist" : "Add to wishlist"}: ${escapeHtml(product.name)}"
              aria-pressed="${wishlisted ? "true" : "false"}"
            >
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20.4s-7-4.4-9.2-8.5C1.2 9 2.7 5.5 6.2 4.8c2-.4 4 .5 5.8 2.4 1.8-1.9 3.8-2.8 5.8-2.4 3.5.7 5 4.2 3.4 7.1C19 16 12 20.4 12 20.4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function getFilteredCatalog() {
    const query = state.searchQuery.trim().toLowerCase();
    let list;

    if (state.activeCategory === "all" && !query && state.sortBy === "featured") {
      list = PRODUCTS.filter((p) => p.section === "trending");
    } else if (state.activeCategory === "all" || state.activeCategory === "all-catalog") {
      list = [...PRODUCTS];
    } else {
      list = PRODUCTS.filter((p) => p.categories.includes(state.activeCategory));
    }

    if (query) {
      list = list.filter((p) => {
        const haystack = `${p.name} ${p.category} ${p.categories.join(" ")} ${p.description}`.toLowerCase();
        return haystack.includes(query);
      });
    }

    if (state.sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "rating-desc") {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }

  function renderCatalog() {
    const items = getFilteredCatalog();
    dom.trendingGrid.innerHTML = items.map(createProductCardMarkup).join("");
    attachImageFallbacks(dom.trendingGrid);

    const hasFilters =
      state.activeCategory !== "all" ||
      state.searchQuery.trim() !== "" ||
      state.sortBy !== "featured";

    dom.resetFiltersBtn.hidden = !hasFilters;
    dom.catalogEmptyState.hidden = items.length > 0;
    dom.trendingGrid.hidden = items.length === 0;

    if (state.activeCategory === "all" && !state.searchQuery.trim() && state.sortBy === "featured") {
      dom.catalogStatus.textContent = `Showing ${items.length} trending demo products`;
    } else if (state.activeCategory === "all-catalog") {
      dom.catalogStatus.textContent = `Showing ${items.length} demo products across all collections`;
    } else if (state.activeCategory !== "all") {
      dom.catalogStatus.textContent = `Showing ${items.length} item${items.length === 1 ? "" : "s"} in ${state.activeCategory}`;
    } else {
      dom.catalogStatus.textContent = `Showing ${items.length} matching demo product${items.length === 1 ? "" : "s"}`;
    }

    updateFilterPillsUI();
  }

  function renderStaticSections() {
    const newArrivals = PRODUCTS.filter((p) => p.section === "new-arrival");
    dom.newArrivalsGrid.innerHTML = newArrivals.map(createProductCardMarkup).join("");
    attachImageFallbacks(dom.newArrivalsGrid);

    const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 6);
    dom.bestSellersGrid.innerHTML = bestSellers.map(createProductCardMarkup).join("");
    attachImageFallbacks(dom.bestSellersGrid);
  }

  function updateFilterPillsUI() {
    const pills = dom.categoryPills.querySelectorAll(".filter-pill");
    pills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.category === state.activeCategory);
    });
  }

  function syncWishlistButtonsInDOM() {
    const buttons = document.querySelectorAll('[data-action="toggle-wishlist"]');
    buttons.forEach((btn) => {
      const id = btn.dataset.productId;
      const active = isInWishlist(id);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  // --------------------------------------------------------------------------
  // Cart & Wishlist Operations
  // --------------------------------------------------------------------------
  function addToCart(productId, size = null, quantity = 1) {
    const product = findProduct(productId);
    if (!product) return;

    const chosenSize = size || product.sizes[0] || "One Size";
    const existing = state.cart.find((item) => item.id === productId && item.size === chosenSize);

    if (existing) {
      existing.quantity += quantity;
    } else {
      state.cart.push({
        id: product.id,
        size: chosenSize,
        quantity
      });
    }

    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateCounters();
    renderCart();
    showToast(`${product.name} (${chosenSize}) added to cart`);
  }

  function updateCartItemQty(productId, size, delta) {
    const index = state.cart.findIndex((item) => item.id === productId && item.size === size);
    if (index === -1) return;

    state.cart[index].quantity += delta;
    if (state.cart[index].quantity <= 0) {
      state.cart.splice(index, 1);
    }

    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateCounters();
    renderCart();
  }

  function removeFromCart(productId, size) {
    state.cart = state.cart.filter((item) => !(item.id === productId && item.size === size));
    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateCounters();
    renderCart();
  }

  function clearCart() {
    state.cart = [];
    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateCounters();
    renderCart();
  }

  function getCartTotals() {
    let totalQty = 0;
    let totalPrice = 0;

    state.cart.forEach((entry) => {
      const product = findProduct(entry.id);
      if (!product) return;
      totalQty += entry.quantity;
      totalPrice += product.price * entry.quantity;
    });

    return { totalQty, totalPrice };
  }

  function toggleWishlist(productId) {
    const product = findProduct(productId);
    if (!product) return;

    if (isInWishlist(productId)) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast(`Removed ${product.name} from wishlist`);
    } else {
      state.wishlist.push(productId);
      showToast(`Saved ${product.name} to wishlist`);
    }

    saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
    updateCounters();
    syncWishlistButtonsInDOM();
    renderWishlist();

    if (state.quickViewProductId === productId) {
      renderQuickView(productId);
    }
  }

  function updateCounters() {
    const { totalQty } = getCartTotals();
    const wishlistTotal = state.wishlist.length;

    dom.cartCount.textContent = String(totalQty);
    dom.mobileCartCount.textContent = String(totalQty);
    dom.accountCartCount.textContent = String(totalQty);

    dom.wishlistCount.textContent = String(wishlistTotal);
    dom.mobileWishlistCount.textContent = String(wishlistTotal);
    dom.accountWishlistCount.textContent = String(wishlistTotal);
  }

  function renderCart() {
    const validEntries = state.cart.filter((entry) => findProduct(entry.id));
    if (validEntries.length !== state.cart.length) {
      state.cart = validEntries;
      saveStorage(STORAGE_KEYS.cart, state.cart);
    }

    if (validEntries.length === 0) {
      dom.cartItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <h3>Your cart is empty</h3>
          <p>Explore our collections and add your favorite outfits to preview the demo shopping cart.</p>
        </div>
      `;
      dom.cartFooter.hidden = true;
      return;
    }

    dom.cartItemsContainer.innerHTML = validEntries
      .map((entry) => {
        const product = findProduct(entry.id);
        return `
          <div class="drawer-item" data-cart-id="${escapeHtml(product.id)}" data-cart-size="${escapeHtml(entry.size)}">
            <div class="media-frame drawer-item-thumb">
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" width="1376" height="768">
              <div class="media-fallback" aria-hidden="true">
                <span class="media-fallback-tag">Demo</span>
              </div>
            </div>
            <div class="drawer-item-info">
              <p class="drawer-item-title">${escapeHtml(product.name)}</p>
              <p class="drawer-item-meta">Size: ${escapeHtml(entry.size)}</p>
              <p class="drawer-item-price">${formatPrice(product.price * entry.quantity)}</p>
              <div class="drawer-item-controls">
                <div class="qty-stepper" aria-label="Quantity controls for ${escapeHtml(product.name)}">
                  <button
                    type="button"
                    class="qty-btn"
                    data-action="cart-dec"
                    data-product-id="${escapeHtml(product.id)}"
                    data-size="${escapeHtml(entry.size)}"
                    aria-label="Decrease quantity"
                  >&minus;</button>
                  <span class="qty-value">${entry.quantity}</span>
                  <button
                    type="button"
                    class="qty-btn"
                    data-action="cart-inc"
                    data-product-id="${escapeHtml(product.id)}"
                    data-size="${escapeHtml(entry.size)}"
                    aria-label="Increase quantity"
                  >+</button>
                </div>
                <button
                  type="button"
                  class="remove-link-btn"
                  data-action="cart-remove"
                  data-product-id="${escapeHtml(product.id)}"
                  data-size="${escapeHtml(entry.size)}"
                >Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    attachImageFallbacks(dom.cartItemsContainer);

    const { totalQty, totalPrice } = getCartTotals();
    dom.cartSummaryQty.textContent = String(totalQty);
    dom.cartSubtotal.textContent = formatPrice(totalPrice);
    dom.cartTotal.textContent = formatPrice(totalPrice);
    dom.cartFooter.hidden = false;
  }

  function renderWishlist() {
    const validIds = state.wishlist.filter((id) => findProduct(id));
    if (validIds.length !== state.wishlist.length) {
      state.wishlist = validIds;
      saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
    }

    if (validIds.length === 0) {
      dom.wishlistItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <h3>Your wishlist is empty</h3>
          <p>Tap the heart icon on any product card to save pieces for later comparison.</p>
        </div>
      `;
      return;
    }

    dom.wishlistItemsContainer.innerHTML = validIds
      .map((id) => {
        const product = findProduct(id);
        return `
          <div class="drawer-item">
            <div class="media-frame drawer-item-thumb">
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" width="1376" height="768">
              <div class="media-fallback" aria-hidden="true">
                <span class="media-fallback-tag">Demo</span>
              </div>
            </div>
            <div class="drawer-item-info">
              <p class="drawer-item-title">${escapeHtml(product.name)}</p>
              <p class="drawer-item-meta">${escapeHtml(product.category)}</p>
              <p class="drawer-item-price">${formatPrice(product.price)}</p>
              <div class="drawer-item-controls">
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-action="wishlist-to-cart"
                  data-product-id="${escapeHtml(product.id)}"
                >Move to Cart</button>
                <button
                  type="button"
                  class="remove-link-btn"
                  data-action="toggle-wishlist"
                  data-product-id="${escapeHtml(product.id)}"
                >Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    attachImageFallbacks(dom.wishlistItemsContainer);
  }

  // --------------------------------------------------------------------------
  // Quick View, Demo Checkout & Account Modals
  // --------------------------------------------------------------------------
  function renderQuickView(productId) {
    const product = findProduct(productId);
    if (!product) return;

    state.quickViewProductId = productId;
    if (!state.selectedSize || !product.sizes.includes(state.selectedSize)) {
      state.selectedSize = product.sizes[0];
    }

    const wishlisted = isInWishlist(product.id);

    dom.quickViewContent.innerHTML = `
      <div class="media-frame media-product">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" width="1376" height="768">
        <div class="media-fallback" aria-hidden="true">
          <span class="media-fallback-tag">${escapeHtml(product.category)}</span>
          <span class="media-fallback-title">${escapeHtml(product.name)}</span>
        </div>
      </div>

      <div class="quick-view-details">
        <span class="eyebrow">${escapeHtml(product.category)} &bull; Demo Product</span>
        <h2 id="quick-view-title" class="modal-title">${escapeHtml(product.name)}</h2>
        <div class="product-rating">
          <span class="rating-star" aria-hidden="true">&#9733;</span>
          <span>${product.rating.toFixed(1)} (${product.reviews} fictional demo reviews)</span>
        </div>

        <div class="product-pricing">
          <span class="product-price">${formatPrice(product.price)}</span>
          <span class="product-original-price">${formatPrice(product.originalPrice)}</span>
          <span class="discount-badge-inline">${escapeHtml(product.discount)}</span>
        </div>

        <p class="quick-view-description">${escapeHtml(product.description)}</p>

        <div>
          <p class="form-label" style="margin-bottom:0.45rem;">Select Size</p>
          <div class="size-selector" role="group" aria-label="Available sizes">
            ${product.sizes
              .map(
                (sz) => `
                  <button
                    type="button"
                    class="size-pill ${sz === state.selectedSize ? "is-selected" : ""}"
                    data-action="select-size"
                    data-size="${escapeHtml(sz)}"
                  >${escapeHtml(sz)}</button>
                `
              )
              .join("")}
          </div>
        </div>

        <div class="quick-view-actions">
          <button
            type="button"
            class="btn btn-primary btn-full"
            data-action="quick-view-add"
            data-product-id="${escapeHtml(product.id)}"
          >
            Add to Cart &mdash; ${formatPrice(product.price)}
          </button>
          <button
            type="button"
            class="btn btn-outline btn-full"
            data-action="toggle-wishlist"
            data-product-id="${escapeHtml(product.id)}"
          >
            ${wishlisted ? "Saved in Wishlist" : "Save to Wishlist"}
          </button>
        </div>
      </div>
    `;

    attachImageFallbacks(dom.quickViewContent);
  }

  function openQuickView(productId) {
    state.selectedSize = null;
    renderQuickView(productId);
    openModal(dom.quickViewBackdrop);
  }

  function renderCheckoutSummary() {
    const { totalQty, totalPrice } = getCartTotals();
    const lines = state.cart
      .map((entry) => {
        const product = findProduct(entry.id);
        if (!product) return "";
        return `
          <div class="checkout-summary-item">
            <span>${escapeHtml(product.name)} (${escapeHtml(entry.size)}) &times; ${entry.quantity}</span>
            <span>${formatPrice(product.price * entry.quantity)}</span>
          </div>
        `;
      })
      .join("");

    dom.checkoutOrderSummary.innerHTML = `
      <p class="checkout-summary-title">Order Summary (${totalQty} item${totalQty === 1 ? "" : "s"})</p>
      ${lines}
      <div class="summary-line summary-total" style="margin-top:0.35rem;">
        <span>Demo Total</span>
        <span>${formatPrice(totalPrice)}</span>
      </div>
    `;
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast("Add items to your cart before opening demo checkout.");
      return;
    }
    closeAllDrawers();
    dom.checkoutBody.hidden = false;
    dom.checkoutConfirmation.hidden = true;
    dom.checkoutFeedback.textContent = "";
    dom.checkoutFeedback.className = "form-feedback";
    renderCheckoutSummary();
    openModal(dom.checkoutBackdrop);
  }

  // --------------------------------------------------------------------------
  // Drawer & Modal Controllers
  // --------------------------------------------------------------------------
  function openSideDrawer(drawer, backdrop) {
    closeAllDrawers();
    closeAllModals();
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
    });
    document.body.style.overflow = "hidden";
  }

  function closeSideDrawer(drawer, backdrop) {
    if (!drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.classList.remove("is-open");
    window.setTimeout(() => {
      if (!drawer.classList.contains("is-open")) {
        backdrop.hidden = true;
      }
    }, 260);
    if (drawer === dom.mobileNavDrawer) {
      dom.mobileMenuToggle.setAttribute("aria-expanded", "false");
    }
    document.body.style.overflow = "";
  }

  function closeAllDrawers() {
    closeSideDrawer(dom.cartDrawer, dom.cartBackdrop);
    closeSideDrawer(dom.wishlistDrawer, dom.wishlistBackdrop);
    closeSideDrawer(dom.mobileNavDrawer, dom.mobileNavBackdrop);
  }

  function openModal(backdrop) {
    closeAllModals();
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    [dom.quickViewBackdrop, dom.checkoutBackdrop, dom.accountBackdrop].forEach((backdrop) => {
      backdrop.hidden = true;
    });
    state.quickViewProductId = null;
    document.body.style.overflow = "";
  }

  // --------------------------------------------------------------------------
  // Filtering & Navigation Helpers
  // --------------------------------------------------------------------------
  function applyCategoryFilter(category, searchTerm = "") {
    state.activeCategory = category || "all";
    state.searchQuery = searchTerm || "";
    dom.catalogSearchInput.value = state.searchQuery;
    dom.headerSearchInput.value = state.searchQuery;
    dom.mobileSearchInput.value = state.searchQuery;
    renderCatalog();
  }

  function resetAllFilters() {
    state.activeCategory = "all";
    state.searchQuery = "";
    state.sortBy = "featured";
    dom.catalogSearchInput.value = "";
    dom.headerSearchInput.value = "";
    dom.mobileSearchInput.value = "";
    dom.catalogSortSelect.value = "featured";
    renderCatalog();
  }

  function scrollToCatalog() {
    const target = document.getElementById("trending");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // --------------------------------------------------------------------------
  // Event Binding
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Header Search Toggle
    dom.headerSearchToggle.addEventListener("click", () => {
      const isHidden = dom.headerSearchBar.hidden;
      dom.headerSearchBar.hidden = !isHidden;
      dom.headerSearchToggle.setAttribute("aria-expanded", String(isHidden));
      if (isHidden) {
        dom.headerSearchInput.focus();
      }
    });

    dom.headerSearchClose.addEventListener("click", () => {
      dom.headerSearchBar.hidden = true;
      dom.headerSearchToggle.setAttribute("aria-expanded", "false");
    });

    dom.headerSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.searchQuery = dom.headerSearchInput.value;
      if (state.activeCategory === "all" && state.searchQuery.trim()) {
        state.activeCategory = "all-catalog";
      }
      dom.catalogSearchInput.value = state.searchQuery;
      renderCatalog();
      scrollToCatalog();
    });

    // Mobile Search Form
    dom.mobileSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.searchQuery = dom.mobileSearchInput.value;
      if (state.activeCategory === "all" && state.searchQuery.trim()) {
        state.activeCategory = "all-catalog";
      }
      dom.catalogSearchInput.value = state.searchQuery;
      renderCatalog();
      closeAllDrawers();
      scrollToCatalog();
    });

    // Mobile Drawer Open/Close
    dom.mobileMenuToggle.addEventListener("click", () => {
      dom.mobileMenuToggle.setAttribute("aria-expanded", "true");
      openSideDrawer(dom.mobileNavDrawer, dom.mobileNavBackdrop);
    });

    dom.mobileMenuClose.addEventListener("click", () => {
      closeSideDrawer(dom.mobileNavDrawer, dom.mobileNavBackdrop);
    });

    dom.mobileNavBackdrop.addEventListener("click", () => {
      closeSideDrawer(dom.mobileNavDrawer, dom.mobileNavBackdrop);
    });

    // Mobile Accordions & Links
    dom.mobileNavDrawer.addEventListener("click", (event) => {
      const trigger = event.target.closest(".mobile-accordion-trigger");
      if (trigger) {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        const submenu = trigger.nextElementSibling;
        trigger.setAttribute("aria-expanded", String(!expanded));
        if (submenu) submenu.hidden = expanded;
        return;
      }

      const navLink = event.target.closest("a");
      if (navLink) {
        closeSideDrawer(dom.mobileNavDrawer, dom.mobileNavBackdrop);
      }
    });

    dom.mobileCartBtn.addEventListener("click", () => {
      openSideDrawer(dom.cartDrawer, dom.cartBackdrop);
    });

    dom.mobileWishlistBtn.addEventListener("click", () => {
      openSideDrawer(dom.wishlistDrawer, dom.wishlistBackdrop);
    });

    // Cart & Wishlist Drawers
    dom.cartOpenBtn.addEventListener("click", () => {
      renderCart();
      openSideDrawer(dom.cartDrawer, dom.cartBackdrop);
    });
    dom.cartCloseBtn.addEventListener("click", () => {
      closeSideDrawer(dom.cartDrawer, dom.cartBackdrop);
    });
    dom.cartBackdrop.addEventListener("click", () => {
      closeSideDrawer(dom.cartDrawer, dom.cartBackdrop);
    });

    dom.wishlistOpenBtn.addEventListener("click", () => {
      renderWishlist();
      openSideDrawer(dom.wishlistDrawer, dom.wishlistBackdrop);
    });
    dom.wishlistCloseBtn.addEventListener("click", () => {
      closeSideDrawer(dom.wishlistDrawer, dom.wishlistBackdrop);
    });
    dom.wishlistBackdrop.addEventListener("click", () => {
      closeSideDrawer(dom.wishlistDrawer, dom.wishlistBackdrop);
    });

    dom.clearCartBtn.addEventListener("click", () => {
      clearCart();
      showToast("Shopping cart cleared");
    });

    dom.openCheckoutBtn.addEventListener("click", openCheckoutModal);

    // Account Modal
    dom.accountOpenBtn.addEventListener("click", () => {
      updateCounters();
      openModal(dom.accountBackdrop);
    });
    dom.accountClose.addEventListener("click", closeAllModals);
    dom.accountBackdrop.addEventListener("click", (event) => {
      if (event.target === dom.accountBackdrop) closeAllModals();
    });
    dom.accountViewWishlist.addEventListener("click", () => {
      closeAllModals();
      renderWishlist();
      openSideDrawer(dom.wishlistDrawer, dom.wishlistBackdrop);
    });
    dom.accountViewCart.addEventListener("click", () => {
      closeAllModals();
      renderCart();
      openSideDrawer(dom.cartDrawer, dom.cartBackdrop);
    });

    // Quick View & Checkout Modals Close
    dom.quickViewClose.addEventListener("click", closeAllModals);
    dom.quickViewBackdrop.addEventListener("click", (event) => {
      if (event.target === dom.quickViewBackdrop) closeAllModals();
    });

    dom.checkoutClose.addEventListener("click", closeAllModals);
    dom.checkoutBackdrop.addEventListener("click", (event) => {
      if (event.target === dom.checkoutBackdrop) closeAllModals();
    });

    // Catalog Filter Pills, Search & Sort
    dom.categoryPills.addEventListener("click", (event) => {
      const pill = event.target.closest(".filter-pill");
      if (!pill) return;
      state.activeCategory = pill.dataset.category || "all";
      renderCatalog();
    });

    dom.catalogSearchInput.addEventListener("input", () => {
      state.searchQuery = dom.catalogSearchInput.value;
      renderCatalog();
    });

    dom.catalogSortSelect.addEventListener("change", () => {
      state.sortBy = dom.catalogSortSelect.value;
      renderCatalog();
    });

    dom.resetFiltersBtn.addEventListener("click", resetAllFilters);
    dom.emptyResetBtn.addEventListener("click", resetAllFilters);

    dom.viewAllProductsBtn.addEventListener("click", () => {
      state.activeCategory = "all-catalog";
      state.searchQuery = "";
      dom.catalogSearchInput.value = "";
      renderCatalog();
      scrollToCatalog();
    });

    // Global Delegated Actions (Cards, Drawers, Category links, Quick View)
    document.addEventListener("click", (event) => {
      const filterTrigger = event.target.closest("[data-filter-category]");
      if (filterTrigger) {
        const category = filterTrigger.dataset.filterCategory;
        const term = filterTrigger.dataset.searchTerm || "";
        applyCategoryFilter(category, term);
        return;
      }

      const socialLink = event.target.closest("[data-demo-social]");
      if (socialLink) {
        event.preventDefault();
        showToast(`${socialLink.dataset.demoSocial} link is a portfolio demo placeholder.`);
        return;
      }

      const actionBtn = event.target.closest("[data-action]");
      if (!actionBtn) return;

      const { action, productId, size } = actionBtn.dataset;

      switch (action) {
        case "add-to-cart":
          addToCart(productId);
          break;
        case "toggle-wishlist":
          toggleWishlist(productId);
          break;
        case "quick-view":
          openQuickView(productId);
          break;
        case "select-size":
          state.selectedSize = size;
          dom.quickViewContent.querySelectorAll(".size-pill").forEach((pill) => {
            pill.classList.toggle("is-selected", pill.dataset.size === size);
          });
          break;
        case "quick-view-add":
          addToCart(productId, state.selectedSize);
          closeAllModals();
          break;
        case "cart-inc":
          updateCartItemQty(productId, size, 1);
          break;
        case "cart-dec":
          updateCartItemQty(productId, size, -1);
          break;
        case "cart-remove":
          removeFromCart(productId, size);
          break;
        case "wishlist-to-cart":
          addToCart(productId);
          if (isInWishlist(productId)) {
            state.wishlist = state.wishlist.filter((id) => id !== productId);
            saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
            updateCounters();
            syncWishlistButtonsInDOM();
            renderWishlist();
          }
          break;
        default:
          break;
      }
    });

    // FAQ Accordion
    dom.faqList.addEventListener("click", (event) => {
      const btn = event.target.closest(".faq-trigger");
      if (!btn) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      const icon = btn.querySelector(".faq-icon");

      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
      if (icon) icon.textContent = expanded ? "+" : "\u2212";
    });

    // Newsletter Form Demo Validation
    dom.newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = dom.newsletterEmail.value.trim();

      if (!isValidEmail(email)) {
        dom.newsletterFeedback.textContent = "Please enter a valid email address (e.g. name@example.com).";
        dom.newsletterFeedback.className = "form-feedback is-error";
        dom.newsletterEmail.focus();
        return;
      }

      dom.newsletterFeedback.textContent = `Demo confirmation: ${email} has been added to our fictional preview list.`;
      dom.newsletterFeedback.className = "form-feedback is-success";
      dom.newsletterForm.reset();
    });

    // Contact Form Demo Validation
    dom.contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(dom.contactForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const subject = String(formData.get("subject") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (name.length < 2 || !isValidEmail(email) || phone.length < 7 || subject.length < 2 || message.length < 5) {
        dom.contactFeedback.textContent = "Please complete all fields with valid demo contact details before submitting.";
        dom.contactFeedback.className = "form-feedback is-error";
        return;
      }

      dom.contactFeedback.textContent = `Thank you, ${name}. Demo message received locally (no data was transmitted).`;
      dom.contactFeedback.className = "form-feedback is-success";
      dom.contactForm.reset();
    });

    // Demo Checkout Form Validation & Confirmation
    dom.checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(dom.checkoutForm);
      const customerName = String(formData.get("customerName") || "").trim();
      const customerEmail = String(formData.get("customerEmail") || "").trim();
      const customerPhone = String(formData.get("customerPhone") || "").trim();
      const deliveryAddress = String(formData.get("deliveryAddress") || "").trim();

      if (
        customerName.length < 2 ||
        !isValidEmail(customerEmail) ||
        customerPhone.length < 7 ||
        deliveryAddress.length < 8
      ) {
        dom.checkoutFeedback.textContent = "Please fill in valid demo customer name, email, phone, and delivery address.";
        dom.checkoutFeedback.className = "form-feedback is-error";
        return;
      }

      const { totalQty, totalPrice } = getCartTotals();
      const refId = `DEMO-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      dom.checkoutBody.hidden = true;
      dom.checkoutConfirmation.hidden = false;
      dom.checkoutConfirmation.innerHTML = `
        <span class="confirmation-badge">Demo Order Confirmed</span>
        <h3 class="modal-title" style="margin-bottom:0.6rem;">Thank You, ${escapeHtml(customerName)}!</h3>
        <p style="color:var(--color-text-muted); margin-bottom:1rem;">
          Reference <strong>${refId}</strong> &bull; ${totalQty} item${totalQty === 1 ? "" : "s"} &bull; Demo Total <strong>${formatPrice(totalPrice)}</strong>
        </p>
        <p class="demo-notice" style="text-align:left; margin-bottom:1.25rem;">
          This confirmation is strictly a front-end demonstration. No payment was processed and no real order was submitted.
        </p>
        <button type="button" class="btn btn-primary" id="checkout-done-btn">Continue Browsing</button>
      `;

      const doneBtn = document.getElementById("checkout-done-btn");
      if (doneBtn) {
        doneBtn.addEventListener("click", closeAllModals);
      }

      clearCart();
      dom.checkoutForm.reset();
    });

    // Escape Key Closes Open Drawers & Modals
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeAllDrawers();
        closeAllModals();
      }
    });
  }

  // --------------------------------------------------------------------------
  // Initialization
  // --------------------------------------------------------------------------
  function init() {
    attachImageFallbacks(document);
    renderStaticSections();
    renderCatalog();
    renderCart();
    renderWishlist();
    updateCounters();
    bindEvents();
  }

  init();
})();
