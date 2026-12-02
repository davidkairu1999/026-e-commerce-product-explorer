import { useState } from "react";
import {
  CATEGORIES,
  DEFAULT_FILTERS,
  filterError,
  money,
  paginate,
  PRODUCTS,
  selectProducts,
  type Filters,
  type Product,
  type Sort,
} from "./catalog";
import {
  cartTotals,
  loadCart,
  saveCart,
  withQuantity,
  type Cart,
} from "./cart";
import { Modal } from "./Modal";
const productImage = (product: Product) =>
  `${import.meta.env.BASE_URL}products/${product.image}`;
function App() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [requestedPage, setRequestedPage] = useState(1);
  const [store, setStore] = useState(loadCart);
  const [selected, setSelected] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const matches = selectProducts(PRODUCTS, filters);
  const page = paginate(matches, requestedPage);
  const error = filterError(filters);
  const total = cartTotals(store.cart);
  const update = (next: Partial<Filters>) => {
    setFilters((current) => ({ ...current, ...next }));
    setRequestedPage(1);
  };
  const reset = () => {
    setFilters(DEFAULT_FILTERS);
    setRequestedPage(1);
  };
  const commit = (cart: Cart) => {
    try {
      saveCart(cart);
      setStore({ cart, error: null, blocked: false });
    } catch {
      setStore({
        cart,
        error:
          "Cart changes could not be saved. Your previous saved cart is unchanged; current changes are available only in this tab.",
        blocked: false,
      });
    }
  };
  const quantity = (id: string) =>
    store.cart.find((line) => line.productId === id)?.quantity ?? 0;
  const add = (product: Product) => {
    if (store.blocked) return;
    const next = withQuantity(store.cart, product.id, quantity(product.id) + 1);
    if (next === store.cart) {
      setNotice(`${product.name} is at its stock limit.`);
      return;
    }
    commit(next);
    setNotice(`${product.name} added to your demo bag.`);
  };
  const fresh = () => {
    if (
      window.confirm(
        "Replace the unreadable saved cart with an empty cart? This cannot be undone.",
      )
    )
      commit([]);
  };
  const changePage = (value: number) => {
    setRequestedPage(value);
    document.getElementById("collection-title")?.focus();
  };
  return (
    <>
      <a className="skip-link" href="#collection">
        Skip to collection
      </a>
      <div className="announcement">
        A thoughtfully fictional collection. Explore freely — no real purchases.
      </div>
      <header className="header">
        <a className="wordmark" href="#top" aria-label="Common home">
          common<span aria-hidden="true">®</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#collection">The collection</a>
          <a href="#about">Our approach</a>
        </nav>
        <button
          className="bag-button"
          onClick={() => setCartOpen(true)}
          aria-label={`Open demo bag, ${total.quantity} items`}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M5 7h14l1 14H4L5 7Zm4 0V5a3 3 0 0 1 6 0v2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
          <span>Bag</span>
          <span className="bag-count">{total.quantity}</span>
        </button>
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">LESS, BUT MORE CONSIDERED.</p>
            <h1>
              Good objects.
              <br />
              <em>Everyday company.</em>
            </h1>
            <p>
              Simple forms, useful details, and a little character.
              <br className="desktop-break" /> Discover a collection made for
              the everyday.
            </p>
            <a className="primary-link" href="#collection">
              Explore the collection
            </a>
            <span className="hero-caption">
              Original illustrations · Fictional products & prices
            </span>
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label="Illustration of a saffron table lamp, clay mug, and forest notebook"
          >
            <span className="art-circle" />
            <img
              className="hero-lamp"
              src={`${import.meta.env.BASE_URL}products/hero-lamp.svg`}
              alt=""
            />
            <img
              className="hero-mug"
              src={`${import.meta.env.BASE_URL}products/hero-mug.svg`}
              alt=""
            />
            <img
              className="hero-notebook"
              src={`${import.meta.env.BASE_URL}products/hero-notebook.svg`}
              alt=""
            />
            <span className="art-caption">
              THE EVERYDAY EDIT
              <br />
              <strong>Form meets function.</strong>
            </span>
          </div>
        </section>
        <section id="collection" className="collection">
          <div className="collection-heading">
            <div>
              <p className="eyebrow">THE COLLECTION</p>
              <h2 id="collection-title" tabIndex={-1}>
                Find your everyday.
              </h2>
            </div>
            <p>12 considered objects. Endless little possibilities.</p>
          </div>
          <div className="catalog-layout">
            <aside className="filters" aria-label="Product filters">
              <div className="filters-heading">
                <h3>Refine your view</h3>
                <button onClick={reset} className="text-button">
                  Reset
                </button>
              </div>
              <label className="search-label">
                Search objects
                <input
                  type="search"
                  placeholder="Try ‘lamp’ or ‘ceramic’"
                  value={filters.query}
                  onChange={(event) => update({ query: event.target.value })}
                />
              </label>
              <fieldset>
                <legend>Category</legend>
                {(["All", ...CATEGORIES] as const).map((category) => (
                  <label className="radio-label" key={category}>
                    <input
                      type="radio"
                      name="category"
                      checked={filters.category === category}
                      onChange={() => update({ category })}
                    />
                    <span>{category === "All" ? "All objects" : category}</span>
                    <span className="category-count">
                      {category === "All"
                        ? PRODUCTS.length
                        : PRODUCTS.filter((p) => p.category === category)
                            .length}
                    </span>
                  </label>
                ))}
              </fieldset>
              <fieldset>
                <legend>
                  Price range <span>(USD)</span>
                </legend>
                <div className="price-fields">
                  <label>
                    Minimum
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={filters.min}
                      onChange={(event) => update({ min: event.target.value })}
                    />
                  </label>
                  <span aria-hidden="true">–</span>
                  <label>
                    Maximum
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="Any"
                      value={filters.max}
                      onChange={(event) => update({ max: event.target.value })}
                    />
                  </label>
                </div>
              </fieldset>
              <label className="availability-label">
                <input
                  type="checkbox"
                  checked={filters.available}
                  onChange={(event) =>
                    update({ available: event.target.checked })
                  }
                />
                In stock only
              </label>
              <div className="filter-note">
                <span aria-hidden="true">✳</span>
                <p>
                  A small collection.
                  <br />A little more intention.
                </p>
              </div>
            </aside>
            <div className="catalog-content">
              <div className="results-toolbar">
                <p role="status">
                  {matches.length} {matches.length === 1 ? "object" : "objects"}
                  {matches.length > 0
                    ? ` · Page ${page.page} of ${page.pages}`
                    : ""}
                </p>
                <label>
                  Sort by
                  <select
                    value={filters.sort}
                    onChange={(event) =>
                      update({ sort: event.target.value as Sort })
                    }
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: low to high</option>
                    <option value="price-desc">Price: high to low</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                </label>
              </div>
              {error && (
                <p role="alert" className="error">
                  {error}
                </p>
              )}
              {store.error && (
                <div className="error" role="alert">
                  <p>{store.error}</p>
                  {store.blocked ? (
                    <button className="text-button" onClick={fresh}>
                      Start fresh cart
                    </button>
                  ) : (
                    <button
                      className="text-button"
                      onClick={() => commit(store.cart)}
                    >
                      Retry saving cart
                    </button>
                  )}
                </div>
              )}
              {matches.length ? (
                <>
                  <div className="product-grid">
                    {page.items.map((product) => (
                      <article className="product-card" key={product.id}>
                        <button
                          className="product-image"
                          onClick={() => setSelected(product)}
                          aria-label={`View ${product.name} details`}
                        >
                          <img
                            src={productImage(product)}
                            alt={`${product.color.toLowerCase()} ${product.name.toLowerCase()} illustration`}
                            width="400"
                            height="360"
                            loading="lazy"
                          />
                          {product.stock === 0 ? (
                            <span className="stock-tag">
                              Currently unavailable
                            </span>
                          ) : product.stock <= 2 ? (
                            <span className="stock-tag limited">
                              Only {product.stock} in this demo
                            </span>
                          ) : null}
                          <span className="detail-hint">
                            Take a closer look
                          </span>
                        </button>
                        <div className="product-meta">
                          <p>
                            {product.category} <span aria-hidden="true">/</span>{" "}
                            {product.color}
                          </p>
                          <div>
                            <h3>
                              <button onClick={() => setSelected(product)}>
                                {product.name}
                              </button>
                            </h3>
                            <span className="price">
                              {money(product.priceCents)}
                            </span>
                          </div>
                          <button
                            className="add-button"
                            disabled={
                              store.blocked ||
                              product.stock === 0 ||
                              quantity(product.id) >= product.stock
                            }
                            onClick={() => add(product)}
                          >
                            {product.stock === 0
                              ? "Out of stock"
                              : quantity(product.id) >= product.stock
                                ? "Stock limit reached"
                                : "Add to demo bag"}
                            <span aria-hidden="true">+</span>
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                  <nav className="pagination" aria-label="Catalog pages">
                    <button
                      disabled={page.page === 1}
                      onClick={() => changePage(page.page - 1)}
                    >
                      Previous
                    </button>
                    <span>
                      Page {page.page} of {page.pages}
                    </span>
                    <button
                      disabled={page.page === page.pages}
                      onClick={() => changePage(page.page + 1)}
                    >
                      Next
                    </button>
                  </nav>
                </>
              ) : (
                <div className="empty-state">
                  <span aria-hidden="true">○</span>
                  <h3>No objects found</h3>
                  <p>Try a different search, category, or price range.</p>
                  <button className="primary-button" onClick={reset}>
                    Reset all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="about" id="about">
          <div>
            <p className="eyebrow">A LITTLE MORE INTENTION</p>
            <h2>
              Useful things.
              <br />
              <em>Thoughtfully imagined.</em>
            </h2>
          </div>
          <div>
            <p>
              Common is a fictional storefront for exploring thoughtful
              interfaces. Every object, illustration, stock count, and price is
              demonstration data.
            </p>
            <p>
              Your demo bag stays in this browser. There is no checkout,
              payment, shipping, or order submission. All illustrations are
              bundled locally.
            </p>
          </div>
        </section>
      </main>
      <footer>
        <a className="wordmark" href="#top">
          common<span aria-hidden="true">®</span>
        </a>
        <p>Fictional objects. Real frontend engineering.</p>
        <span>PROJECT 100 / 026</span>
      </footer>
      <div className="toast" role="status" aria-live="polite">
        {notice}
      </div>
      {selected && (
        <Modal title={selected.name} onClose={() => setSelected(null)}>
          <div className="detail-panel">
            <img
              src={productImage(selected)}
              alt={`${selected.color} ${selected.name} illustration`}
            />
            <div>
              <p className="eyebrow">
                {selected.category} / {selected.color}
              </p>
              <p className="detail-price">{money(selected.priceCents)}</p>
              <p>{selected.description}</p>
              <dl>
                <div>
                  <dt>Material</dt>
                  <dd>{selected.material}</dd>
                </div>
                <div>
                  <dt>Demo stock</dt>
                  <dd>{selected.stock} available</dd>
                </div>
              </dl>
              <button
                className="primary-button"
                onClick={() => add(selected)}
                disabled={
                  store.blocked || quantity(selected.id) >= selected.stock
                }
              >
                {selected.stock === 0
                  ? "Out of stock"
                  : quantity(selected.id) >= selected.stock
                    ? "Stock limit reached"
                    : "Add to demo bag"}
              </button>
              <p role="status">{notice}</p>
              <p className="disclaimer">
                Fictional item. No purchase or payment is possible.
              </p>
            </div>
          </div>
        </Modal>
      )}
      {cartOpen && (
        <Modal title="Your demo bag" onClose={() => setCartOpen(false)}>
          <div className="cart-panel">
            <p className="disclaimer">
              A local simulation. There is no checkout.
            </p>
            {store.error && (
              <p role="alert" className="error">
                {store.error}
              </p>
            )}
            {store.cart.length ? (
              <>
                <ul className="cart-lines">
                  {store.cart.map((line) => {
                    const product = PRODUCTS.find(
                      (p) => p.id === line.productId,
                    );
                    if (!product) return null;
                    return (
                      <li key={product.id}>
                        <img src={productImage(product)} alt="" />
                        <div className="cart-line-info">
                          <h3>{product.name}</h3>
                          <p>{money(product.priceCents)} each</p>
                          <div className="quantity-controls">
                            <button
                              aria-label={`Decrease ${product.name} quantity`}
                              disabled={line.quantity === 1}
                              onClick={() =>
                                commit(
                                  withQuantity(
                                    store.cart,
                                    product.id,
                                    line.quantity - 1,
                                  ),
                                )
                              }
                            >
                              −
                            </button>
                            <span aria-label={`${product.name} quantity`}>
                              {line.quantity}
                            </span>
                            <button
                              aria-label={`Increase ${product.name} quantity`}
                              disabled={line.quantity >= product.stock}
                              onClick={() =>
                                commit(
                                  withQuantity(
                                    store.cart,
                                    product.id,
                                    line.quantity + 1,
                                  ),
                                )
                              }
                            >
                              +
                            </button>
                            <button
                              className="remove-button"
                              onClick={() => {
                                if (
                                  window.confirm(
                                    `Remove ${product.name} from your demo bag?`,
                                  )
                                )
                                  commit(
                                    withQuantity(store.cart, product.id, 0),
                                  );
                              }}
                            >
                              Remove
                              <span className="sr-only"> {product.name}</span>
                            </button>
                          </div>
                        </div>
                        <strong>
                          {money(product.priceCents * line.quantity)}
                        </strong>
                      </li>
                    );
                  })}
                </ul>
                <div className="cart-total">
                  <span>Demo total · {total.quantity} items</span>
                  <strong data-testid="cart-total">{money(total.cents)}</strong>
                </div>
                <p className="cart-note">
                  Illustrative product totals only. Taxes and shipping are not
                  modeled.
                </p>
              </>
            ) : (
              <div className="empty-state">
                <h3>Your bag is taking a breather.</h3>
                <p>
                  Add an object from the collection to try the simulated cart.
                </p>
              </div>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
export default App;
