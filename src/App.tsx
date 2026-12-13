// @ts-nocheck
import { useState } from "react";
import "./App.css";

import Menu from "./components/Menu";
import Shop from "./components/Shop";
import Contact from "./components/Contact";

export const burgers = [
  {
    id: 1,
    name: "Classic Burger",
    description: "Juicy beef patty, fresh lettuce, tomato, and classic sauce.",
    price: 99,
    emoji: "🍔",
    tag: "Classic",
  },
  {
    id: 2,
    name: "Cheese Burger",
    description:
      "A juicy beef patty topped with melted cheese and fresh vegetables.",
    price: 119,
    emoji: "🧀",
    tag: "Cheesy",
  },
  {
    id: 3,
    name: "Double Beef Burger",
    description: "Two beef patties stacked with cheese and our signature sauce.",
    price: 159,
    emoji: "🍔",
    tag: "Big Bite",
  },
  {
    id: 4,
    name: "Bacon Burger",
    description: "Beef, crispy bacon, cheese, lettuce, and smoky burger sauce.",
    price: 149,
    emoji: "🥓",
    tag: "Savory",
  },
  {
    id: 5,
    name: "Chicken Burger",
    description: "Crispy chicken fillet with lettuce and creamy mayonnaise.",
    price: 129,
    emoji: "🍗",
    tag: "Crispy",
  },
  {
    id: 6,
    name: "BBQ Burger",
    description: "Beef patty with smoky barbecue sauce and caramelized onions.",
    price: 139,
    emoji: "🔥",
    tag: "Smoky",
  },
  {
    id: 7,
    name: "Mushroom Burger",
    description: "Beef, sautéed mushrooms, melted cheese, and creamy sauce.",
    price: 149,
    emoji: "🍄",
    tag: "Creamy",
  },
  {
    id: 8,
    name: "Tasty Special",
    description: "Our signature burger with beef, cheese, egg, and special sauce.",
    price: 179,
    emoji: "⭐",
    tag: "Signature",
  },
];

export const formatPrice = (price) =>
  `₱${Number(price).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function App() {
  // About is now the first page shown when the app runs.
  const [activePage, setActivePage] = useState("about");

  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [order, setOrder] = useState(null);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const addToCart = (burger) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.burger.id === burger.id
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.burger.id === burger.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { burger, quantity: 1 }];
    });
  };

  const changeQuantity = (burgerId, change) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.burger.id === burgerId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (burgerId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.burger.id !== burgerId)
    );
  };

  const checkout = () => {
    if (cart.length === 0) {
      return {
        error: "Your cart is empty. Add a burger before checkout.",
      };
    }

    if (!customerName.trim()) {
      return {
        error: "Please enter your name before placing your order.",
      };
    }

    const total = cart.reduce(
      (sum, item) => sum + item.burger.price * item.quantity,
      0
    );

    const newOrder = {
      orderNumber: `TB-${Date.now().toString().slice(-6)}`,
      customerName: customerName.trim(),
      items: cart.map((item) => ({ ...item })),
      total,
      date: new Date().toLocaleString(),
    };

    setOrder(newOrder);
    setCart([]);
    setCustomerName("");

    return { success: true };
  };

  const finishOrder = () => {
    setOrder(null);
    setActivePage("menu");
  };

  const navigate = (page) => {
    setActivePage(page);
  };

  return (
    <div className="app">
      <header className="site-header">
        <button
          className="brand"
          onClick={() => navigate("about")}
          aria-label="Go to About"
        >
          <span className="brand-icon">🍔</span>

          <span>
            <strong>TASTY</strong>
            <small>BURGER</small>
          </span>
        </button>

        <nav className="main-nav" aria-label="Main navigation">
          {["about", "menu", "shop", "contact"].map((page) => (
            <button
              key={page}
              className={
                activePage === page ? "nav-link active" : "nav-link"
              }
              onClick={() => navigate(page)}
            >
              {page.charAt(0).toUpperCase() + page.slice(1)}

              {page === "shop" && cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </button>
          ))}
        </nav>

        <button
          className="header-cart"
          onClick={() => navigate("shop")}
        >
          <span aria-hidden="true">🛒</span>
          <span>Cart</span>
          <strong>{cartCount}</strong>
        </button>
      </header>

      <main className="page-content">
        {activePage === "about" && (
          <section className="content-section about-page">
            <div className="section-heading">
              <p className="eyebrow">OUR STORY</p>

              <h1>About Tasty Burger</h1>

              <p className="section-intro">
                Good food, great flavor, and burgers made for your cravings.
              </p>
            </div>

            <div className="about-card">
              <div className="about-emoji" aria-hidden="true">
                🍔
              </div>

              <div>
                <h2>Made for burger lovers</h2>

                <p>
                  Welcome to Tasty Burger, where every bite brings you a
                  delicious burger experience. We serve satisfying burgers
                  made with flavorful ingredients, tasty toppings, and soft
                  buns.
                </p>

                <p>
                  Whether you’re craving a quick meal or sharing food with
                  friends, Tasty Burger is here to make your cravings worth it.
                  Our goal is to make ordering easy and every burger enjoyable.
                </p>

                <button
                  className="primary-button"
                  onClick={() => navigate("menu")}
                >
                  Explore Our Menu
                </button>
              </div>
            </div>
          </section>
        )}

        {activePage === "menu" && (
          <Menu burgers={burgers} onAddToCart={addToCart} />
        )}

        {activePage === "shop" && (
          <Shop
            cart={cart}
            customerName={customerName}
            setCustomerName={setCustomerName}
            onChangeQuantity={changeQuantity}
            onRemove={removeFromCart}
            onCheckout={checkout}
            order={order}
            onFinishOrder={finishOrder}
          />
        )}

        {activePage === "contact" && <Contact />}
      </main>

      <footer className="site-footer">
        <p>
          Tasty Burger. Made for burger lovers.
        </p>

        <button onClick={() => navigate("contact")}>
          Contact Us
        </button>
      </footer>
    </div>
  );
}

export default App;
