
import { useMemo, useState } from "react";
import "./App.css";

const productsData = [
  { id: 1, name: "AirBeat Pro Headphones", category: "Electronics", price: 2499, oldPrice: 3999, rating: 4.8, emoji: "🎧", image: "photo-1505740420928-5e560c06d30e", tag: "BESTSELLER", color: "#e8e5ff" },
  { id: 2, name: "Classic Urban Sneakers", category: "Fashion", price: 1899, oldPrice: 2999, rating: 4.6, emoji: "👟", image: "photo-1542291026-7eec264c27ff", tag: "HOT DEAL", color: "#ffe8e8" },
  { id: 3, name: "SmartFit Pro Watch", category: "Electronics", price: 3299, oldPrice: 4999, rating: 4.9, emoji: "⌚", image: "photo-1523275335684-37898b6baf30", tag: "NEW", color: "#e2f3ee" },
  { id: 4, name: "Premium Travel Backpack", category: "Accessories", price: 1499, oldPrice: 2199, rating: 4.5, emoji: "🎒", image: "photo-1553062407-98eeb64c6a62", tag: "POPULAR", color: "#fff0dc" },
  { id: 5, name: "Minimal White Sneakers", category: "Fashion", price: 2199, oldPrice: 3499, rating: 4.7, emoji: "👞", image: "photo-1549298916-b41d501d3772", tag: "TRENDING", color: "#e5e7eb" },
  { id: 6, name: "Wireless Music Speaker", category: "Electronics", price: 1799, oldPrice: 2599, rating: 4.4, emoji: "🔊", image: "photo-1608043152269-423dbba4e7e1", tag: "SALE", color: "#f0e5ff" },
  { id: 7, name: "Everyday Style Sunglasses", category: "Accessories", price: 999, oldPrice: 1599, rating: 4.3, emoji: "🕶️", image: "photo-1511499767150-a48a237f0083", tag: "BESTSELLER", color: "#fce7f3" },
  { id: 8, name: "Modern Running Shoes", category: "Fashion", price: 2799, oldPrice: 3999, rating: 4.8, emoji: "👟", image: "photo-1460353581641-37baddab0fa2", tag: "LIMITED", color: "#dbeafe" },
];

const categories = ["All", "Electronics", "Fashion", "Accessories"];

function App() {
  const [products] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [products, category, search, sort]);

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  function showNotice(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2200);
  }

  function addToCart(product) {
    setCart((currentCart) => {
      const found = currentCart.find((item) => item.id === product.id);

      if (found) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [...currentCart, { ...product, qty: 1 }];
    });

    showNotice(`${product.name} added to cart!`);
  }

  function changeQuantity(id, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + amount } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function toggleWishlist(product) {
    const exists = wishlist.includes(product.id);

    setWishlist((current) =>
      exists
        ? current.filter((id) => id !== product.id)
        : [...current, product.id]
    );

    showNotice(exists ? "Removed from wishlist" : "Added to wishlist ❤️");
  }

  function scrollToProducts() {
    document.getElementById("shop")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <div className="store">
      <div className="announcement">
        ✨ MEGA SALE IS LIVE — EXTRA SAVINGS ON YOUR FAVOURITES!
        <span> FREE SHIPPING ON ORDERS ABOVE ₹999</span>
      </div>

      <header className="navbar">
        <a href="#home" className="logo">
          nova<span>cart.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#benefits">Why Us</a>
        </nav>

        <div className="nav-actions">
          <button
            className="icon-button"
            aria-label="Wishlist"
            onClick={() => {
              setCategory("All");
              setSearch("");
              document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            ♡ <span className="small-count">{wishlist.length}</span>
          </button>

          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
          >
            🛍️ Cart <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-label">
              <span className="pulse-dot"></span>
              YOUR NEXT FAVOURITE THING IS HERE
            </div>

            <h1>
              Upgrade your
              <br />
              <span>everyday.</span>
            </h1>

            <p>
              Discover products you'll love. Incredible styles,
              smart gadgets and everyday essentials — all in one place.
            </p>

            <div className="hero-buttons">
              <button className="primary-button" onClick={scrollToProducts}>
                Explore Collection <span>↗</span>
              </button>
              <a href="#benefits" className="secondary-button">
                Why NovaCart? →
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>8+</strong>
                <span>Curated Products</span>
              </div>
              <div>
                <strong>4.7/5</strong>
                <span>Average Rating</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Demo Experience</span>
              </div>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-glow"></div>
            <div className="floating-card floating-top">
              <span>⚡</span>
              <div>
                <strong>Flash Deals</strong>
                <small>Big style. Better prices.</small>
              </div>
            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85"
                alt="Premium wireless headphones"
              />
            </div>

            <div className="floating-card floating-bottom">
              <span className="rating-star">★</span>
              <div>
                <strong>Loved by shoppers</strong>
                <small>Find your next favourite</small>
              </div>
            </div>

            <div className="discount-bubble">
              UP TO
              <strong>40%</strong>
              OFF*
            </div>
          </div>
        </section>

        <section className="benefits-strip" id="benefits">
          <div><span>🚚</span><div><strong>Easy Shopping</strong><small>Simple cart experience</small></div></div>
          <div><span>💎</span><div><strong>Curated Products</strong><small>Handpicked demo collection</small></div></div>
          <div><span>🔒</span><div><strong>Demo Checkout</strong><small>No real payments taken</small></div></div>
          <div><span>💬</span><div><strong>Friendly Support</strong><small>Here to help you</small></div></div>
        </section>

        <section className="categories-section" id="categories">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND YOUR VIBE</span>
              <h2>Shop by <span>category.</span></h2>
            </div>
            <p>A little something for every kind of you.</p>
          </div>

          <div className="category-grid">
            <button className="category-card cat-electronics" onClick={() => { setCategory("Electronics"); scrollToProducts(); }}>
              <span className="category-emoji">🎧</span>
              <span><strong>Electronics</strong><small>Smart choices →</small></span>
            </button>
            <button className="category-card cat-fashion" onClick={() => { setCategory("Fashion"); scrollToProducts(); }}>
              <span className="category-emoji">👟</span>
              <span><strong>Fashion</strong><small>Own your style →</small></span>
            </button>
            <button className="category-card cat-accessories" onClick={() => { setCategory("Accessories"); scrollToProducts(); }}>
              <span className="category-emoji">🕶️</span>
              <span><strong>Accessories</strong><small>Little details →</small></span>
            </button>
            <button className="category-card cat-all" onClick={() => { setCategory("All"); scrollToProducts(); }}>
              <span className="category-emoji">✨</span>
              <span><strong>Everything</strong><small>Explore it all →</small></span>
            </button>
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading shop-heading">
            <div>
              <span className="eyebrow">THE GOOD STUFF</span>
              <h2>Our <span>collection.</span></h2>
              <p className="product-count">
                {filteredProducts.length} products to explore
              </p>
            </div>
            <label className="sort-box">
              <span>Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </label>
          </div>

          <div className="shop-toolbar">
            <div className="filters">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "filter active-filter" : "filter"}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <label className="search-box">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Find something awesome..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <article
                className="product-card"
                key={product.id}
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div
                  className="product-image"
                  style={{ backgroundColor: product.color }}
                >
                  <span className="product-tag">{product.tag}</span>

                  <button
                    className={`wishlist-button ${wishlist.includes(product.id) ? "wish-active" : ""}`}
                    onClick={() => toggleWishlist(product)}
                    aria-label="Toggle wishlist"
                  >
                    {wishlist.includes(product.id) ? "♥" : "♡"}
                  </button>

                  <img
                    src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=650&q=80`}
                    alt={product.name}
                    loading="lazy"
                  />

                  <button
                    className="quick-add"
                    onClick={() => addToCart(product)}
                  >
                    + Quick add
                  </button>
                </div>

                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <h3>{product.name}</h3>

                  <div className="product-rating">
                    <span>★</span> {product.rating}
                    <span className="rating-label"> · Customer rating</span>
                  </div>

                  <div className="price-row">
                    <div className="price">
                      ₹{product.price.toLocaleString("en-IN")}
                      <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                    </div>
                    <span className="save-label">
                      {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
                    </span>
                  </div>

                  <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                  >
                    Add to cart <span>↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-results">
              <span>🔎</span>
              <h3>No products found</h3>
              <p>Try another search or category.</p>
              <button onClick={() => { setSearch(""); setCategory("All"); }}>
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="promo-section">
          <div className="promo-copy">
            <span className="eyebrow">A LITTLE TREAT FOR YOU</span>
            <h2>Good finds.<br /><span>Even better prices.</span></h2>
            <p>Your next favourite product might be just one click away.</p>
            <button className="promo-button" onClick={scrollToProducts}>
              Shop the collection ↗
            </button>
          </div>
          <div className="promo-visual">
            <div className="promo-orbit"></div>
            <div className="promo-product">🎧</div>
            <div className="promo-mini-card">✨<br />Made for<br />your everyday</div>
          </div>
        </section>

        <section className="newsletter">
          <div>
            <span className="eyebrow">THE NOVACART CLUB</span>
            <h2>Good things are <span>coming.</span></h2>
            <p>Sign up for product updates and special offers.</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); showNotice("Thanks for joining the demo newsletter!"); e.currentTarget.reset(); }}>
            <input type="email" placeholder="Enter your email address" required />
            <button type="submit">Join the club ↗</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="logo">nova<span>cart.</span></a>
            <p>A little more joy in every shopping experience.</p>
          </div>
          <div><strong>Explore</strong><a href="#shop">Shop all</a><a href="#categories">Categories</a><a href="#home">Featured</a></div>
          <div><strong>Help</strong><a href="#benefits">How it works</a><a href="#shop">Products</a><a href="mailto:hello@example.com">Contact demo</a></div>
          <div><strong>Follow the vibe</strong><p>Made for curious shoppers. ✨</p><p>Instagram · Pinterest · Facebook</p></div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 NovaCart. Student project demo.</span>
          <span>Designed with ♥ and React</span>
        </div>
      </footer>

      {notice && <div className="toast" role="status">{notice}</div>}

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <div><span className="eyebrow">YOUR PICKS</span><h2>Shopping cart <span>({cartCount})</span></h2></div>
              <button className="close-cart" onClick={() => setCartOpen(false)}>×</button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <span>🛍️</span>
                <h3>Your cart is waiting</h3>
                <p>Find something you love and add it here.</p>
                <button className="primary-button" onClick={() => { setCartOpen(false); scrollToProducts(); }}>
                  Explore products →
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-item-image" style={{ backgroundColor: item.color }}>
                        <img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=180&q=75`} alt={item.name} />
                      </div>
                      <div className="cart-item-details">
                        <strong>{item.name}</strong>
                        <span>₹{item.price.toLocaleString("en-IN")}</span>
                        <div className="quantity-control">
                          <button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity">−</button>
                          <span>{item.qty}</span>
                          <button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">+</button>
                        </div>
                      </div>
                      <button className="remove-item" onClick={() => setCart((current) => current.filter((p) => p.id !== item.id))} aria-label="Remove item">×</button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div><span>Subtotal</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div>
                  <div><span>Shipping</span><strong>{cartTotal >= 999 ? "FREE" : "Calculated later"}</strong></div>
                  <div className="total-row"><span>Total</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div>
                  <button className="checkout-button" onClick={() => showNotice("Demo only — checkout and payments are not connected.")}>
                    Continue to checkout ↗
                  </button>
                  <p>🔒 Demo checkout. No payment will be taken.</p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
