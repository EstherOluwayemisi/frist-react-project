import { useState } from "react";
import "./ShoppingList.css";
function ShoppingList() {
  const [items, setItem] = useState([
    { id: 1, name: "Bread", quantity: 1 },
    { id: 2, name: "Milk", quantity: 3 },
    { id: 3, name: "Milk", quantity: 6 },
  ]);
  const Increment = (id) => {
    setItem((prevItems) =>
      prevItems.map((items) =>
        items.id === id ? { ...items, quantity: items.quantity + 1 } : items
      )
    );
  };
  const Decrement = (id) => {
    setItem((prevItems) =>
      prevItems.map((items) =>
        items.id === id && items.quantity > 0
          ? { ...items, quantity: items.quantity - 1 }
          : items
      )
    );
  };
  return (
    <div className="shopping-list">
      <h2 className="shopping-text">My shopping List</h2>
      {items.length === 0 ? (
        <p>No items yet</p>
      ) : (
        items.map((items) => (
          <div className="item" key={items.id}>
            <br />
            <strong>{items.name}</strong> quantity {items.quantity}
            <button onClick={() => Increment(items.id)}>+</button>
            <button onClick={() => Decrement(items.id)}>-</button>
          </div>
        ))
      )}
    </div>
  );
}
export default ShoppingList;
