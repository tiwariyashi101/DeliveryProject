// Card.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "./redux/cartSlice";

function Card({
  id,
  image,
  name,
  ingredients,
  mealType,
  price = "₹299",
  oldPrice,
  badge,
  rating = 5.0,
}) {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e?.stopPropagation?.();
    const numericPrice = typeof price === "string" ? Number(String(price).replace(/[^\d.-]/g, "")) || 0 : Number(price) || 0;
    dispatch(addToCart({ id: id ?? name, name, image, price: numericPrice, qty: 1 }));
  };

  return (
    <>
      <article className="group relative m-2 flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg">
        {/* Image */}
        <div className="relative h-48 overflow-hidden rounded-t-2xl bg-gray-50">
          <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
          {badge && <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-3 py-1 text-xs font-semibold text-white shadow">{badge}</span>}
          <div className="absolute right-3 top-3 flex items-center gap-2">
            <div className="rounded-full bg-white/80 px-2 py-0.5 text-xs font-medium text-slate-800 backdrop-blur-sm shadow-sm">⭐ {Number(rating).toFixed(1)}</div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div>
            <h3 className="text-md font-semibold text-slate-900 line-clamp-2">{name}</h3>
            <p className="mt-1 text-sm text-slate-500">{Array.isArray(mealType) ? mealType.join(", ") : mealType}</p>
          </div>

          <div className="mt-auto flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-slate-900">{price}</span>
                {oldPrice && <span className="text-sm text-slate-400 line-through">{oldPrice}</span>}
              </div>
              <p className="mt-1 text-xs text-slate-500">Ingredients: {ingredients}</p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <button onClick={(e) => { e.stopPropagation(); setOpen(true); }} className="rounded-md border border-gray-200 bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm hover:bg-gray-50">Quick view</button>

              <button onClick={handleAdd} className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-slate-900 to-slate-700 px-3 py-2 text-sm font-medium text-white shadow-md hover:-translate-y-0.5 focus:outline-none">
                {/* cart svg */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17"/></svg>
                Add
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
          <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex gap-6">
              <img src={image} alt={name} className="h-48 w-48 rounded-lg object-cover" />
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h4 className="text-xl font-semibold text-slate-900">{name}</h4>
                  <button onClick={() => setOpen(false)} className="text-slate-500 hover:text-slate-700">✕</button>
                </div>
                <p className="mt-2 text-sm text-slate-600">{Array.isArray(mealType) ? mealType.join(", ") : mealType}</p>
                <p className="mt-3 text-sm text-slate-700">Ingredients: {ingredients}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <div className="text-lg font-bold text-slate-900">{price}</div>
                    {oldPrice && <div className="text-sm text-slate-400 line-through">{oldPrice}</div>}
                  </div>

                  <div className="flex gap-2">
                    <Link to={`/page/${id}`} className="rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">View details</Link>
                    <button onClick={(e) => { e.stopPropagation(); handleAdd(); setOpen(false); }} className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white">Add to cart</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Card;
