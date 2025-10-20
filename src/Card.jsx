import React, { useState } from "react";
import { Link } from "react-router-dom";

function Card({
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


  return (
    <>
      <article className="group relative m-2 flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg">
        {/* Image */}
        <div className="relative h-48 overflow-hidden rounded-t-2xl bg-gray-50">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />

          {/* Badge top-left */}
          {badge && (
            <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-3 py-1 text-xs font-semibold text-white shadow">
              {badge}
            </span>
          )}

          {/* Discount / Rating top-right */}
          <div className="absolute right-3 top-3 flex items-center gap-2">
            <div className="rounded-full bg-white/80 px-2 py-0.5 text-xs font-medium text-slate-800 backdrop-blur-sm shadow-sm">
              ⭐ {rating.toFixed(1)}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div>
            <h3 className="text-md font-semibold text-slate-900 line-clamp-2">
              {name}
            </h3>
            <p className="mt-1 text-sm text-slate-500">{mealType}</p>
          </div>

          <div className="mt-auto flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-slate-900">{price}</span>
                {oldPrice && (
                  <span className="text-sm text-slate-400 line-through">{oldPrice}</span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-500">Ingredients: {ingredients}</p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => setOpen(true)}
                className="rounded-md border border-gray-200 bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-gray-50"
                aria-label={`Quick view ${name}`}
              >
                Quick view
              </button>

              <button
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-slate-900 to-slate-700 px-3 py-2 text-sm font-medium text-white shadow-md transition-transform duration-150 hover:translate-y-[-2px] focus:outline-none"
                aria-label={`Add ${name} to cart`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17" />
                </svg>
                Add
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Simple Modal for Quick View */}
      {open && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex gap-6">
              <img src={image} alt={name} className="h-48 w-48 flex-shrink-0 rounded-lg object-cover" />
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between">
                  <h4 className="text-xl font-semibold text-slate-900">{name}</h4>
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close quick view"
                    className="text-slate-500 transition hover:text-slate-700"
                  >
                    ✕
                  </button>
                </div>

                <p className="mt-2 text-sm text-slate-600">{mealType}</p>
                <p className="mt-3 text-sm text-slate-700">Ingredients: {ingredients}</p>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <div className="text-lg font-bold text-slate-900">{price}</div>
                    {oldPrice && <div className="text-sm text-slate-400 line-through">{oldPrice}</div>}
                  </div>

                  <div className="flex gap-2">
                    <Link  to="/page" className="rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                      View details
                    </Link>
                    <button className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white">
                      Add to cart
                    </button>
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
