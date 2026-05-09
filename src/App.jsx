import { useEffect, useMemo, useState } from "react";

const TAX_RATE = 0.0625;

const categories = [
  { id: "all", label: "All" },
  { id: "pizza", label: "Pizza" },
  { id: "subs", label: "Subs" },
  { id: "sandwiches", label: "Sandwiches" },
  { id: "dinner", label: "Dinner" },
  { id: "salads", label: "Salads" },
  { id: "sides", label: "Sides" },
  { id: "drinks", label: "Drinks" },
];

const menuItems = [
  {
    id: 1,
    name: "Classic Margherita",
    price: 12.99,
    category: "pizza",
    description: "Tomato sauce, fresh mozzarella, basil, olive oil.",
    tags: ["Vegetarian", "Popular"],
    accent: "#cf3d2e",
  },
  {
    id: 2,
    name: "Pepperoni Cup",
    price: 14.99,
    category: "pizza",
    description: "Mozzarella, curled pepperoni, oregano, house red sauce.",
    tags: ["Best seller"],
    accent: "#b92722",
  },
  {
    id: 3,
    name: "Garden Deluxe",
    price: 15.99,
    category: "pizza",
    description: "Peppers, onions, mushrooms, olives, spinach, mozzarella.",
    tags: ["Vegetarian"],
    accent: "#6f9c46",
  },
  {
    id: 4,
    name: "BBQ Chicken Pie",
    price: 16.99,
    category: "pizza",
    description: "Roasted chicken, BBQ sauce, red onion, cheddar, parsley.",
    tags: ["Smoky"],
    accent: "#b86b25",
  },
  {
    id: 5,
    name: "Joe's Special",
    price: 18.99,
    category: "pizza",
    description: "Sausage, peppers, onions, mushrooms, extra mozzarella.",
    tags: ["House pick"],
    accent: "#8f2e1e",
  },
  {
    id: 6,
    name: "White Garlic",
    price: 14.49,
    category: "pizza",
    description: "Ricotta, mozzarella, garlic oil, parmesan, cracked pepper.",
    tags: ["No red sauce"],
    accent: "#d9aa44",
  },
  {
    id: 7,
    name: "Italian Cold Sub",
    price: 10.49,
    category: "subs",
    description: "Ham, salami, provolone, lettuce, tomato, oil, vinegar.",
    tags: ["Toasted option"],
    accent: "#9a2f24",
  },
  {
    id: 8,
    name: "Turkey Club Sub",
    price: 10.99,
    category: "subs",
    description: "Turkey, bacon, provolone, lettuce, tomato, mayo.",
    tags: ["Lunch favorite"],
    accent: "#c78a3a",
  },
  {
    id: 9,
    name: "Philly Cheesesteak",
    price: 12.49,
    category: "subs",
    description: "Shaved steak, onions, peppers, provolone, toasted roll.",
    tags: ["Hot sub"],
    accent: "#7d5a36",
  },
  {
    id: 10,
    name: "Meatball Parmesan",
    price: 11.99,
    category: "sandwiches",
    description: "House meatballs, marinara, mozzarella, parmesan roll.",
    tags: ["Saucy"],
    accent: "#b9342a",
  },
  {
    id: 11,
    name: "Chicken Parm Sandwich",
    price: 12.99,
    category: "sandwiches",
    description: "Breaded chicken, marinara, melted mozzarella.",
    tags: ["Crispy"],
    accent: "#ca7a28",
  },
  {
    id: 12,
    name: "Sausage and Peppers",
    price: 11.49,
    category: "sandwiches",
    description: "Italian sausage, sweet peppers, onions, toasted roll.",
    tags: ["Hot"],
    accent: "#7d9a4e",
  },
  {
    id: 13,
    name: "Baked Ziti",
    price: 13.99,
    category: "dinner",
    description: "Ziti, ricotta, mozzarella, marinara, garlic bread.",
    tags: ["Comfort"],
    accent: "#d06437",
  },
  {
    id: 14,
    name: "Chicken Alfredo Plate",
    price: 15.99,
    category: "dinner",
    description: "Fettuccine, grilled chicken, creamy alfredo, parmesan.",
    tags: ["Rich"],
    accent: "#d6b15a",
  },
  {
    id: 15,
    name: "Eggplant Parmesan",
    price: 14.99,
    category: "dinner",
    description: "Breaded eggplant, marinara, mozzarella, side pasta.",
    tags: ["Vegetarian"],
    accent: "#7a3c74",
  },
  {
    id: 16,
    name: "Caesar Salad",
    price: 9.99,
    category: "salads",
    description: "Romaine, parmesan, croutons, Caesar dressing.",
    tags: ["Add chicken"],
    accent: "#6c8c3d",
  },
  {
    id: 17,
    name: "Greek Salad",
    price: 10.99,
    category: "salads",
    description: "Greens, tomatoes, cucumbers, olives, feta, oregano.",
    tags: ["Fresh"],
    accent: "#4a8a75",
  },
  {
    id: 18,
    name: "Antipasto Salad",
    price: 12.49,
    category: "salads",
    description: "Greens, ham, salami, provolone, olives, peppers.",
    tags: ["Shareable"],
    accent: "#af4f37",
  },
  {
    id: 19,
    name: "Garlic Knots",
    price: 5.49,
    category: "sides",
    description: "Six knots tossed in garlic butter with marinara.",
    tags: ["Snack"],
    accent: "#d6a145",
  },
  {
    id: 20,
    name: "Mozzarella Sticks",
    price: 7.49,
    category: "sides",
    description: "Crispy mozzarella sticks with warm marinara.",
    tags: ["Popular"],
    accent: "#d39a2f",
  },
  {
    id: 21,
    name: "Wings",
    price: 9.99,
    category: "sides",
    description: "Six wings with buffalo, BBQ, garlic parm, or plain.",
    tags: ["Sauce choice"],
    accent: "#a73a25",
  },
  {
    id: 22,
    name: "Fountain Soda",
    price: 2.49,
    category: "drinks",
    description: "Coke, Diet Coke, Sprite, root beer, lemonade.",
    tags: ["Refill"],
    accent: "#407aab",
  },
  {
    id: 23,
    name: "Italian Ice",
    price: 3.99,
    category: "drinks",
    description: "Lemon, cherry, mango, or blue raspberry.",
    tags: ["Cool"],
    accent: "#3a94a8",
  },
  {
    id: 24,
    name: "Bottled Water",
    price: 1.99,
    category: "drinks",
    description: "Chilled spring water.",
    tags: ["Grab and go"],
    accent: "#5f8ebd",
  },
];

const pizzaBookItems = menuItems.filter((item) => item.category === "pizza");

const discounts = {
  JOE10: {
    label: "10% off",
    description: "Good on today's pickup orders.",
    type: "percent",
    value: 0.1,
    min: 0,
  },
  SLICE5: {
    label: "$5 off",
    description: "Spend $30 or more.",
    type: "fixed",
    value: 5,
    min: 30,
  },
  FAMILY20: {
    label: "$20 family bundle",
    description: "Applied as 15% off orders over $45.",
    type: "percent",
    value: 0.15,
    min: 45,
  },
};

const promotions = [
  {
    title: "Weekday Slice Run",
    code: "JOE10",
    detail: "Ten percent off online pickup orders placed before 4 PM.",
  },
  {
    title: "Family Night",
    code: "FAMILY20",
    detail: "Two pies, sides, and drinks scale better with this bundle code.",
  },
  {
    title: "Sub Shop Lunch",
    code: "SLICE5",
    detail: "Take five dollars off a cart over $30.",
  },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function loadStoredCart() {
  try {
    const saved = localStorage.getItem("joesPizzaCart");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  const [view, setView] = useState("home");
  const [cart, setCart] = useState(loadStoredCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [orderType, setOrderType] = useState("pickup");
  const [discountInput, setDiscountInput] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [discountMessage, setDiscountMessage] = useState("");
  const [orderComplete, setOrderComplete] = useState(false);

  useEffect(() => {
    localStorage.setItem("joesPizzaCart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    document.body.classList.toggle("drawer-active", cartOpen);
    return () => document.body.classList.remove("drawer-active");
  }, [cartOpen]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const totals = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const discountDef = appliedDiscount ? discounts[appliedDiscount] : null;
    const canApply = discountDef && subtotal >= discountDef.min;
    const discount = canApply
      ? discountDef.type === "percent"
        ? subtotal * discountDef.value
        : discountDef.value
      : 0;
    const discountedSubtotal = Math.max(subtotal - discount, 0);
    const tax = discountedSubtotal * TAX_RATE;
    const serviceFee = orderType === "delivery" && subtotal > 0 ? 2.99 : 0;

    return {
      subtotal,
      discount,
      tax,
      serviceFee,
      total: discountedSubtotal + tax + serviceFee,
    };
  }, [appliedDiscount, cart, orderType]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navigateTo = (target) => {
    setView("home");
    window.setTimeout(() => {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  const addToCart = (item, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return current.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        );
      }

      return [...current, { ...item, quantity }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (itemId, change) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const applyDiscount = (codeSource = discountInput) => {
    const code = codeSource.trim().toUpperCase();
    const discountDef = discounts[code];

    if (!discountDef) {
      setDiscountMessage("Enter JOE10, SLICE5, or FAMILY20.");
      setAppliedDiscount(null);
      return;
    }

    if (totals.subtotal < discountDef.min) {
      setDiscountMessage(
        `${code} unlocks at ${formatCurrency(discountDef.min)} before tax.`
      );
      setAppliedDiscount(null);
      return;
    }

    setAppliedDiscount(code);
    setDiscountInput(code);
    setDiscountMessage(`${code} applied.`);
    setCartOpen(true);
  };

  const clearCart = () => {
    setCart([]);
    setAppliedDiscount(null);
    setDiscountInput("");
    setDiscountMessage("");
  };

  const checkout = () => {
    if (!cart.length) return;
    setOrderComplete(true);
    setCartOpen(false);
  };

  const closeConfirmation = () => {
    setOrderComplete(false);
    clearCart();
  };

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onLegal={() => {
          setView("legal");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onNavigate={navigateTo}
        view={view}
      />

      {view === "legal" ? (
        <LegalPage onBack={() => navigateTo("#menu")} />
      ) : (
        <main>
          <Hero onNavigate={navigateTo} onCartOpen={() => setCartOpen(true)} />
          <PromotionSection onApply={applyDiscount} />
          <PizzaFlipBook onAddToCart={addToCart} />
          <MenuSection
            activeCategory={activeCategory}
            filteredItems={filteredItems}
            onAddToCart={addToCart}
            onCategoryChange={setActiveCategory}
          />
          <BusinessInfo />
          <AllergyNotice />
          <VisitSection />
        </main>
      )}

      <CartDrawer
        appliedDiscount={appliedDiscount}
        cart={cart}
        discountInput={discountInput}
        discountMessage={discountMessage}
        isOpen={cartOpen}
        onApplyDiscount={applyDiscount}
        onCheckout={checkout}
        onClear={clearCart}
        onClose={() => setCartOpen(false)}
        onDiscountInput={setDiscountInput}
        onOrderTypeChange={setOrderType}
        onQuantityChange={updateQuantity}
        orderType={orderType}
        totals={totals}
      />

      <CartButton cartCount={cartCount} onClick={() => setCartOpen(true)} />
      <Footer
        onLegal={() => {
          setView("legal");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onNavigate={navigateTo}
      />

      {orderComplete && (
        <OrderConfirmation
          orderType={orderType}
          total={totals.total}
          onClose={closeConfirmation}
        />
      )}
    </div>
  );
}

function Header({ cartCount, onCartOpen, onLegal, onNavigate, view }) {
  const [navOpen, setNavOpen] = useState(false);
  const links = [
    ["#home", "Home"],
    ["#promotions", "Deals"],
    ["#pizza-book", "Pizza Book"],
    ["#menu", "Menu"],
    ["#visit", "Visit"],
  ];

  const handleNav = (target) => {
    setNavOpen(false);
    onNavigate(target);
  };

  return (
    <header className="site-header">
      <div className="topline">
        <a className="skip-link" href="#menu">
          Skip to menu
        </a>
        <div className="brand" role="button" tabIndex="0" onClick={() => handleNav("#home")}>
          <PizzaMark />
          <div>
            <span>Joe's</span>
            <strong>Pizza & Sub Shop</strong>
          </div>
        </div>

        <div className="header-actions">
          <a className="phone-link" href="tel:15551234567">
            (555) 123-4567
          </a>
          <button
            className="icon-button nav-toggle"
            type="button"
            aria-label="Open navigation"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((open) => !open)}
          >
            <MenuIcon />
          </button>
          <button className="cart-top-button" type="button" onClick={onCartOpen}>
            <CartIcon />
            <span>{cartCount}</span>
          </button>
        </div>
      </div>

      <nav className={`nav-bar ${navOpen ? "open" : ""}`} aria-label="Primary">
        {links.map(([target, label]) => (
          <button
            className="nav-link"
            key={target}
            type="button"
            onClick={() => handleNav(target)}
          >
            {label}
          </button>
        ))}
        <button
          className={`nav-link ${view === "legal" ? "active" : ""}`}
          type="button"
          onClick={() => {
            setNavOpen(false);
            onLegal();
          }}
        >
          Legal
        </button>
      </nav>
    </header>
  );
}

function Hero({ onCartOpen, onNavigate }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-copy">
        <p className="eyebrow">Open Monday to Friday, 11 AM to 11 PM</p>
        <h1>Joe's Pizza & Sub Shop</h1>
        <p className="hero-lede">
          Neighborhood pies, hot subs, dinner plates, and fast pickup built for
          the lunch rush and family nights.
        </p>
        <div className="hero-actions">
          <button className="primary-button" type="button" onClick={() => onNavigate("#menu")}>
            Order Now
          </button>
          <button className="secondary-button" type="button" onClick={onCartOpen}>
            View Cart
          </button>
        </div>
        <div className="service-grid" aria-label="Ordering details">
          <span>Pickup in 20-30 min</span>
          <span>Local delivery</span>
          <span>Catering trays</span>
        </div>
      </div>
      <div className="hero-card" aria-label="Featured pizza animation">
        <AnimatedPizzaSign />
        <div className="order-status">
          <span className="status-dot" />
          <div>
            <strong>Kitchen is taking orders</strong>
            <p>Today's featured pie: Pepperoni Cup</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PromotionSection({ onApply }) {
  return (
    <section className="section-block promotion-section" id="promotions">
      <div className="section-heading">
        <p className="eyebrow">Promotions</p>
        <h2>Deals that fit real orders</h2>
      </div>
      <div className="promo-grid">
        {promotions.map((promo) => (
          <article className="promo-card" key={promo.code}>
            <PromoSvg code={promo.code} />
            <div>
              <span className="promo-code">{promo.code}</span>
              <h3>{promo.title}</h3>
              <p>{promo.detail}</p>
            </div>
            <button className="text-button" type="button" onClick={() => onApply(promo.code)}>
              Apply Code
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function PizzaFlipBook({ onAddToCart }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("next");
  const [isFlipping, setIsFlipping] = useState(false);
  const activePizza = pizzaBookItems[activeIndex];
  const nextIndex = (activeIndex + 1) % pizzaBookItems.length;
  const prevIndex =
    (activeIndex - 1 + pizzaBookItems.length) % pizzaBookItems.length;
  const previewIndex = direction === "next" ? nextIndex : prevIndex;
  const previewPizza = pizzaBookItems[previewIndex];

  const turnPage = (nextDirection) => {
    if (isFlipping) return;

    setDirection(nextDirection);
    setIsFlipping(true);
    window.setTimeout(() => {
      setActiveIndex(nextDirection === "next" ? nextIndex : prevIndex);
      setIsFlipping(false);
    }, 620);
  };

  return (
    <section className="section-block flipbook-section" id="pizza-book">
      <div className="flipbook-copy">
        <p className="eyebrow">Pizza flip book</p>
        <h2>Spin through the pies</h2>
        <p>
          A circular menu card for pizza browsing, with placeholder SVG pies now
          and room for real photography later.
        </p>
        <div className="active-pizza-meta">
          <span>{activePizza.tags[0]}</span>
          <strong>{activePizza.name}</strong>
          <p>{activePizza.description}</p>
          <b>{formatCurrency(activePizza.price)}</b>
        </div>
        <div className="flipbook-actions">
          <button className="icon-label-button" type="button" onClick={() => turnPage("prev")}>
            <ArrowLeftIcon />
            Prev
          </button>
          <button className="primary-button" type="button" onClick={() => onAddToCart(activePizza)}>
            Add Pizza
          </button>
          <button className="icon-label-button" type="button" onClick={() => turnPage("next")}>
            Next
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      <div
        className={`pizza-book ${isFlipping ? `is-flipping ${direction}` : ""}`}
        aria-live="polite"
      >
        <div className="book-backdrop" />
        <div className="pizza-page preview">
          <PizzaSvg item={previewPizza} />
        </div>
        <div className="pizza-page current">
          <PizzaSvg item={activePizza} />
        </div>
        <div className="pizza-page page-leaf" aria-hidden="true">
          <PizzaSvg item={activePizza} />
        </div>
        <div className="book-ring">
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}

function MenuSection({
  activeCategory,
  filteredItems,
  onAddToCart,
  onCategoryChange,
}) {
  return (
    <section className="section-block menu-section" id="menu">
      <div className="section-heading">
        <p className="eyebrow">Full menu</p>
        <h2>Order pizza, subs, plates, and sides</h2>
      </div>

      <div className="category-scroll" aria-label="Menu categories">
        {categories.map((category) => (
          <button
            className={`category-chip ${
              activeCategory === category.id ? "active" : ""
            }`}
            key={category.id}
            type="button"
            onClick={() => onCategoryChange(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredItems.map((item) => (
          <MenuCard item={item} key={item.id} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

function MenuCard({ item, onAddToCart }) {
  return (
    <article className="menu-card">
      <MenuArt item={item} />
      <div className="menu-card-body">
        <div className="item-title-row">
          <h3>{item.name}</h3>
          <strong>{formatCurrency(item.price)}</strong>
        </div>
        <p>{item.description}</p>
        <div className="tag-row">
          {item.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button className="add-button" type="button" onClick={() => onAddToCart(item)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}

function BusinessInfo() {
  const cards = [
    {
      title: "Catering",
      text: "Half trays, full trays, salad bowls, sub platters, and scheduled pickup windows.",
      icon: <TrayIcon />,
    },
    {
      title: "Rewards",
      text: "Earn a stamp on every online order and redeem a free side after five visits.",
      icon: <RewardIcon />,
    },
    {
      title: "Fast pickup",
      text: "Text updates can keep customers moving without waiting in a line.",
      icon: <TimerIcon />,
    },
  ];

  return (
    <section className="section-block business-section">
      <div className="business-grid">
        {cards.map((card) => (
          <article className="business-card" key={card.title}>
            {card.icon}
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AllergyNotice() {
  return (
    <section className="allergy-notice" aria-label="Food allergy notice">
      <AlertIcon />
      <div>
        <h2>Food Allergy Caution</h2>
        <p>
          Menu items may contain or contact wheat, milk, eggs, soy, tree nuts,
          peanuts, fish, shellfish, sesame, and other allergens. Please call the
          shop before ordering if you have a food allergy.
        </p>
      </div>
    </section>
  );
}

function VisitSection() {
  return (
    <section className="section-block visit-section" id="visit">
      <div className="visit-copy">
        <p className="eyebrow">Visit Joe's</p>
        <h2>Pickup counter, delivery, and catering</h2>
        <p>
          123 Main Street, Anytown, USA. Phone orders are welcome and catering
          requests can be scheduled ahead.
        </p>
      </div>
      <div className="visit-actions">
        <a className="primary-button" href="tel:15551234567">
          Call the Shop
        </a>
        <a
          className="secondary-button"
          href="https://maps.google.com/?q=123+Main+Street+Anytown+USA"
          rel="noreferrer"
          target="_blank"
        >
          Directions
        </a>
        <a className="secondary-button" href="mailto:info@joespizza.com">
          Catering Email
        </a>
      </div>
    </section>
  );
}

function CartDrawer({
  appliedDiscount,
  cart,
  discountInput,
  discountMessage,
  isOpen,
  onApplyDiscount,
  onCheckout,
  onClear,
  onClose,
  onDiscountInput,
  onOrderTypeChange,
  onQuantityChange,
  orderType,
  totals,
}) {
  return (
    <>
      <button
        className={`drawer-scrim ${isOpen ? "open" : ""}`}
        type="button"
        aria-label="Close cart"
        onClick={onClose}
      />
      <aside className={`cart-drawer ${isOpen ? "open" : ""}`} aria-label="Cart">
        <div className="drawer-header">
          <div>
            <span>Your order</span>
            <strong>{cart.length ? `${cart.length} cart lines` : "Cart is empty"}</strong>
          </div>
          <button className="icon-button" type="button" aria-label="Close cart" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <div className="order-type" role="group" aria-label="Order type">
          <button
            className={orderType === "pickup" ? "active" : ""}
            type="button"
            onClick={() => onOrderTypeChange("pickup")}
          >
            Pickup
          </button>
          <button
            className={orderType === "delivery" ? "active" : ""}
            type="button"
            onClick={() => onOrderTypeChange("delivery")}
          >
            Delivery
          </button>
        </div>

        <div className="cart-lines">
          {!cart.length ? (
            <div className="empty-cart">
              <PizzaMark />
              <p>Add a pizza, sub, or side to start your order.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-line" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{formatCurrency(item.price)}</span>
                </div>
                <div className="quantity-controls">
                  <button type="button" onClick={() => onQuantityChange(item.id, -1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => onQuantityChange(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <form
          className="discount-form"
          onSubmit={(event) => {
            event.preventDefault();
            onApplyDiscount();
          }}
        >
          <label htmlFor="discount-code">Discount code</label>
          <div>
            <input
              id="discount-code"
              placeholder="JOE10"
              value={discountInput}
              onChange={(event) => onDiscountInput(event.target.value)}
            />
            <button type="submit">Apply</button>
          </div>
          {discountMessage && <p>{discountMessage}</p>}
          {appliedDiscount && <span className="applied-code">{appliedDiscount}</span>}
        </form>

        <div className="cart-totals">
          <div>
            <span>Subtotal</span>
            <strong>{formatCurrency(totals.subtotal)}</strong>
          </div>
          <div>
            <span>Discount</span>
            <strong>-{formatCurrency(totals.discount)}</strong>
          </div>
          <div>
            <span>Tax</span>
            <strong>{formatCurrency(totals.tax)}</strong>
          </div>
          {orderType === "delivery" && (
            <div>
              <span>Delivery</span>
              <strong>{formatCurrency(totals.serviceFee)}</strong>
            </div>
          )}
          <div className="grand-total">
            <span>Total</span>
            <strong>{formatCurrency(totals.total)}</strong>
          </div>
        </div>

        <div className="drawer-actions">
          <button className="secondary-button" type="button" onClick={onClear}>
            Clear
          </button>
          <button
            className="primary-button"
            type="button"
            disabled={!cart.length}
            onClick={onCheckout}
          >
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}

function CartButton({ cartCount, onClick }) {
  return (
    <button className="floating-cart" type="button" onClick={onClick} aria-label="Open cart">
      <CartIcon />
      <span>{cartCount}</span>
    </button>
  );
}

function LegalPage({ onBack }) {
  return (
    <main className="legal-page">
      <div className="legal-hero">
        <p className="eyebrow">Legal</p>
        <h1>Shop policies and notices</h1>
        <p>
          Placeholder legal content for a local restaurant website. A business
          owner should have final terms reviewed before publishing.
        </p>
        <button className="primary-button" type="button" onClick={onBack}>
          Back to Menu
        </button>
      </div>

      <section className="legal-grid">
        <article>
          <h2>Terms of Use</h2>
          <p>
            Prices, availability, hours, taxes, fees, and promotions may change
            without notice. Online checkout is a prototype and does not process
            payments.
          </p>
        </article>
        <article>
          <h2>Privacy</h2>
          <p>
            This demo stores cart contents in the browser so the order can
            persist during a visit. Do not collect payment or personal data
            without a production privacy policy and secure checkout provider.
          </p>
        </article>
        <article>
          <h2>Allergen Notice</h2>
          <p>
            Food is prepared in a shared kitchen. Cross-contact is possible.
            Guests with allergies should call the shop before placing an order.
          </p>
        </article>
        <article>
          <h2>Refunds</h2>
          <p>
            Refund and remake requests should be directed to the store on the
            same day as pickup or delivery, with the order details available.
          </p>
        </article>
      </section>
    </main>
  );
}

function Footer({ onLegal, onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <PizzaMark />
        <div>
          <strong>Joe's Pizza & Sub Shop</strong>
          <span>Fresh pies, hot subs, weekday pickup.</span>
        </div>
      </div>
      <div className="footer-links">
        <button type="button" onClick={() => onNavigate("#menu")}>
          Menu
        </button>
        <button type="button" onClick={() => onNavigate("#promotions")}>
          Deals
        </button>
        <button type="button" onClick={onLegal}>
          Legal
        </button>
        <a href="mailto:info@joespizza.com">Contact</a>
      </div>
      <p className="copyright">
        Copyright 2026 Joe's Pizza & Sub Shop. Demo website layout.
      </p>
    </footer>
  );
}

function OrderConfirmation({ orderType, total, onClose }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="confirmation-modal">
        <AnimatedCheck />
        <h2>Order received</h2>
        <p>
          Your {orderType} order total is {formatCurrency(total)}. This demo
          checkout does not charge a card.
        </p>
        <button className="primary-button" type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

function PizzaSvg({ item }) {
  const accent = item?.accent || "#cf3d2e";
  const toppings = [
    [78, 74, "#b62f2a", 12],
    [142, 70, "#8a2d21", 10],
    [174, 120, "#6c8d45", 8],
    [104, 132, "#ba3b32", 11],
    [142, 165, "#8f4e2d", 9],
    [70, 160, "#6f8e41", 8],
  ];

  return (
    <svg className="pizza-svg" viewBox="0 0 240 240" role="img" aria-label={item?.name || "Pizza"}>
      <circle cx="120" cy="120" r="108" fill="#d79742" />
      <circle cx="120" cy="120" r="94" fill={accent} />
      <circle cx="120" cy="120" r="82" fill="#ffd86b" />
      <path
        d="M120 40 C150 72 168 95 202 113 C165 126 145 146 126 201 C103 157 80 134 39 119 C77 100 95 76 120 40Z"
        fill="#ffe08a"
        opacity="0.72"
      />
      <path
        className="cheese-pull"
        d="M126 48 C128 82 124 112 133 146 C138 164 129 178 122 191"
        fill="none"
        stroke="#f5b83d"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {toppings.map(([cx, cy, fill, r]) => (
        <circle cx={cx} cy={cy} fill={fill} key={`${cx}-${cy}`} r={r} />
      ))}
      <path
        d="M48 121 C88 111 151 111 192 121"
        fill="none"
        stroke="#fff3bf"
        strokeLinecap="round"
        strokeWidth="6"
        opacity="0.85"
      />
    </svg>
  );
}

function AnimatedPizzaSign() {
  return (
    <svg className="animated-sign" viewBox="0 0 460 360" role="img" aria-label="Animated pizza oven">
      <rect x="22" y="42" width="416" height="276" rx="30" fill="#fff9ed" />
      <path d="M80 296 H380 V166 C380 98 325 58 230 58 C135 58 80 98 80 166Z" fill="#9e3126" />
      <path d="M117 294 H343 V176 C343 128 302 98 230 98 C158 98 117 128 117 176Z" fill="#2f2622" />
      <g className="oven-flame">
        <path d="M215 272 C196 242 216 223 229 199 C253 231 273 246 246 281Z" fill="#f4a21f" />
        <path d="M230 282 C218 258 235 244 241 224 C255 247 266 260 250 284Z" fill="#f8d86e" />
      </g>
      <g className="steam-lines" fill="none" stroke="#8f2e1e" strokeLinecap="round" strokeWidth="7">
        <path d="M156 94 C135 72 170 61 149 37" />
        <path d="M230 80 C209 58 246 47 224 23" />
        <path d="M304 94 C283 72 318 61 297 37" />
      </g>
      <g className="hero-pizza">
        <PizzaSvg item={menuItems[1]} />
      </g>
    </svg>
  );
}

function MenuArt({ item }) {
  return (
    <div className="menu-art" style={{ "--item-accent": item.accent }}>
      {item.category === "pizza" ? (
        <PizzaSvg item={item} />
      ) : (
        <svg viewBox="0 0 220 150" role="img" aria-label={`${item.name} placeholder`}>
          <rect x="20" y="95" width="180" height="24" rx="12" fill="#c98d43" />
          <rect x="30" y="58" width="160" height="42" rx="20" fill="var(--item-accent)" />
          <circle cx="72" cy="78" r="9" fill="#fff2bd" />
          <circle cx="112" cy="72" r="8" fill="#6f8e41" />
          <circle cx="148" cy="82" r="9" fill="#fff2bd" />
          <path d="M42 63 C78 32 146 32 178 63" fill="none" stroke="#d8a24c" strokeWidth="18" strokeLinecap="round" />
          <path d="M56 108 C85 128 137 128 166 108" fill="none" stroke="#7d4e2d" strokeWidth="7" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

function PizzaMark() {
  return (
    <svg className="pizza-mark" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M9 10 C26 8 43 12 56 22 L26 58Z" fill="#d99a36" />
      <path d="M16 16 C29 15 41 18 50 24 L27 51Z" fill="#ffd56c" />
      <circle cx="29" cy="25" r="5" fill="#a52821" />
      <circle cx="39" cy="32" r="4" fill="#a52821" />
      <circle cx="28" cy="39" r="4" fill="#68883f" />
      <path d="M13 11 C29 9 43 12 56 22" fill="none" stroke="#8e2b22" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function PromoSvg({ code }) {
  return (
    <svg className="promo-svg" viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="39" fill="#fff3d4" />
      <path className="ticket-wiggle" d="M24 34 H72 V62 H24 Z" fill="#9e3126" />
      <circle cx="34" cy="48" r="5" fill="#fff3d4" />
      <circle cx="62" cy="48" r="5" fill="#fff3d4" />
      <text x="48" y="82" textAnchor="middle" fontSize="13" fontWeight="800" fill="#312922">
        {code}
      </text>
    </svg>
  );
}

function AnimatedCheck() {
  return (
    <svg className="animated-check" viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="38" fill="#e9f3dc" />
      <path d="M30 48 L42 61 L68 34" fill="none" stroke="#6f8e41" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6 H21 L19 14 H8 L6 3 H3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <circle cx="9" cy="20" r="1.5" fill="currentColor" />
      <circle cx="18" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7 H20 M4 12 H20 M4 17 H20" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 6 L8 12 L14 18 M9 12 H20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 6 L16 12 L10 18 M4 12 H15" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <path d="M28 7 L51 48 H5Z" fill="#fff4d8" stroke="#9e3126" strokeWidth="4" />
      <path d="M28 20 V34" stroke="#9e3126" strokeLinecap="round" strokeWidth="5" />
      <circle cx="28" cy="41" r="3" fill="#9e3126" />
    </svg>
  );
}

function TrayIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M13 39 H51 L47 53 H17Z" fill="#fff0c2" stroke="#9e3126" strokeWidth="3" />
      <path d="M20 38 C22 24 31 17 43 15" fill="none" stroke="#6f8e41" strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="34" r="16" fill="#d99a36" />
      <circle cx="32" cy="34" r="11" fill="#ffd56c" />
    </svg>
  );
}

function RewardIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="26" r="17" fill="#fff0c2" stroke="#9e3126" strokeWidth="3" />
      <path d="M23 40 L19 57 L32 50 L45 57 L41 40" fill="#6f8e41" />
      <path d="M25 27 L30 32 L40 21" fill="none" stroke="#9e3126" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
    </svg>
  );
}

function TimerIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="35" r="21" fill="#fff0c2" stroke="#9e3126" strokeWidth="3" />
      <path d="M26 10 H38 M32 15 V9 M32 35 L43 28" stroke="#9e3126" strokeLinecap="round" strokeWidth="4" />
      <path className="timer-hand" d="M32 35 L32 22" stroke="#6f8e41" strokeLinecap="round" strokeWidth="4" />
    </svg>
  );
}

export default App;
