import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("shopeaseCart") || "[]")
  );
  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem("shopeaseOrders") || "[]")
  );
  const [showCart, setShowCart] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [search, setSearch] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("shopeaseCart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("shopeaseOrders", JSON.stringify(orders));
  }, [orders]);

  const products = [
    { name: "Water Bottle", price: 199, icon: "🍼" },
    { name: "Pencil Kit", price: 99, icon: "✏️" },
    { name: "Headphones", price: 799, icon: "🎧" },
    { name: "School Bag", price: 599, icon: "🎒" },
    { name: "Watch", price: 499, icon: "⌚" },
    { name: "Notebook", price: 49, icon: "📓" }
  ];

  const addToCart = (product) => {
    setCart((previous) => [...previous, product]);
  };

  const removeItem = (index) => {
    setCart((previous) =>
      previous.filter((item, i) => i !== index)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price, 0
  );

  const placeOrder = () => {
    if (cart.length === 0) return;

    setOrders((previous) => [
      ...previous,
      { items: [...cart], total }
    ]);
    setCart([]);
    setShowCart(false);
    alert("Order placed successfully!");
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(activeSearch.toLowerCase())
  );

  return (
    <div className="app">
      <h1>🛍️ ShopEase</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (e.target.value === "") setActiveSearch("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setActiveSearch(search.trim());
              setShowCart(false);
              setShowHistory(false);
            }
          }}
        />

        <button onClick={() => {
          setActiveSearch(search.trim());
          setShowCart(false);
          setShowHistory(false);
        }}>
          🔍 Search
        </button>
      </div>

      <div>
        <button onClick={() => {
          setShowCart(true);
          setShowHistory(false);
        }}>
          🛒 Cart ({cart.length})
        </button>

        <button onClick={() => {
          setShowHistory(true);
          setShowCart(false);
        }}>
          📦 Order History
        </button>
      </div>

      {showCart && (
        <div>
          <h2>Your Cart</h2>
          {cart.length === 0 && <p>Cart is empty</p>}

          {cart.map((item, index) => (
            <p key={index}>
              {item.icon} {item.name} - ₹{item.price}
              <button onClick={() => removeItem(index)}>
                Remove
              </button>
            </p>
          ))}

          <h3>Total: ₹{total}</h3>
          <button onClick={placeOrder}>Place Order</button>
        </div>
      )}

      {showHistory && (
        <div>
          <h2>Order History</h2>
          {orders.length === 0 && <p>No orders yet</p>}

          {orders.map((order, index) => (
            <div key={index}>
              <h3>Order {index + 1}</h3>
              {order.items.map((item, i) => (
                <p key={i}>
                  {item.icon} {item.name} - ₹{item.price}
                </p>
              ))}
              <p>Total: ₹{order.total}</p>
            </div>
          ))}
        </div>
      )}

      {(showCart || showHistory) && (
        <button onClick={() => {
          setShowCart(false);
          setShowHistory(false);
        }}>
          ← Back to Shop
        </button>
      )}

      {!showCart && !showHistory && (
        <div className="products">
          {filteredProducts.map((product) => (
            <div className="product" key={product.name}>
              <h1>{product.icon}</h1>
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
          {filteredProducts.length === 0 && (
            <p>No products found</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;