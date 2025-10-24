// src/pages/CartPage.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "./redux/cartSlice.jsx";

export default function CartPage() {
  const items = useSelector((s) => s.cart?.items ?? []);
  const dispatch = useDispatch();

  const total = items.reduce((sum, it) => sum + (Number(it.price) || 0) * (it.qty || 1), 0);

  if (!items.length) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
        <p className="text-gray-600">Add some tasty pizzas 🍕</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Your Cart</h2>

      <ul className="space-y-4">
        {items.map((it) => (
          <li key={it.id} className="flex items-center justify-between bg-white p-4 rounded shadow-sm">
            <div className="flex items-center gap-4">
              {it.image && <img src={it.image} alt={it.name} className="w-16 h-16 object-cover rounded" />}
              <div>
                <div className="font-medium">{it.name}</div>
                <div className="text-sm text-gray-500">{it.variant ?? ""} {it.base ? `• ${it.base}` : ""}</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-lg font-semibold">₹ {it.price}</div>
              <button
                onClick={() => dispatch(removeFromCart({ id: it.id }))}
                className="text-sm text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-lg font-medium">Total</div>
        <div className="text-2xl font-bold">₹ {total}</div>
      </div>
    </div>
  );
}
