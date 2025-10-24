// Product.jsx
import React, { useEffect, useState } from "react";
import localData from "./data";
import Card from "./Card";

export default function Product() {
  // constants
  const FETCH_URL = "https://dummyjson.com/recipes"; // <-- set remote URL if you want to fetch data, otherwise keep empty

  // products shown in UI and an immutable original copy
  const [products, setProducts] = useState(localData);
  const [originalData, setOriginalData] = useState(localData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // optional fetch: only runs if FETCH_URL is non-empty

  

  // Filters (note: mealType may be array or string)
  const showTopRated = () => {
    const rated = originalData.filter((item) => Number(item.rating) >= 4.8);
    setProducts(rated);
  };

  const showDinner = () => {
    const dinner = originalData.filter((item) =>
      Array.isArray(item.mealType)
        ? item.mealType.includes("Dinner")
        : String(item.mealType).includes("Dinner")
    );
    setProducts(dinner);
  };

  const showLunch = () => {
    const lunch = originalData.filter((item) =>
      Array.isArray(item.mealType)
        ? item.mealType.includes("Lunch")
        : String(item.mealType).includes("Lunch")
    );
    setProducts(lunch);
  };

  const showBreakfast = () => {
    const breakfast = originalData.filter((item) =>
      Array.isArray(item.mealType)
        ? item.mealType.includes("Breakfast")
        : String(item.mealType).includes("Breakfast")
    );
    setProducts(breakfast);
  };

  // Sorting (treat missing price as 0)
  const sortHighToLow = () => {
    const sorted = [...products].sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    setProducts(sorted);
  };

  const sortLowToHigh = () => {
    const sorted = [...products].sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    setProducts(sorted);
  };

  // Reset to original full list
  const resetFilters = () => setProducts(originalData);

  // Sample onAdd handler (you can lift this up)
  const handleAdd = (item) => {
    console.log("Add to cart:", item);
    // integrate with context / redux / localStorage as needed
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-wrap gap-3 mb-6 justify-center">
        <button className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90" onClick={showTopRated}>
          Top Rated
        </button>

        <button className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90" onClick={showDinner}>
          Dinner
        </button>

        <button className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90" onClick={showLunch}>
          Lunch
        </button>

        <button className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90" onClick={showBreakfast}>
          Breakfast
        </button>

        <button className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90" onClick={sortHighToLow}>
          Price: High → Low
        </button>

        <button className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90" onClick={sortLowToHigh}>
          Price: Low → High
        </button>

        <button className="rounded bg-red-600 px-4 py-2 text-white hover:opacity-90" onClick={resetFilters}>
          Reset
        </button>
      </div>

      {loading && <div className="text-center text-gray-600">Loading...</div>}
      {error && <div className="text-center text-red-600">Error: {error}</div>}

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products && products.length > 0 ? (
          products.map((product) => (
            <Card
              key={product.id ?? product._id}
              id={product.id ?? product._id}
              image={product.image}
              name={product.name}
              ingredients={product.ingredients}
              mealType={product.mealType}
              price={product.price}
              oldPrice={product.oldPrice}
              badge={product.badge}
              rating={product.rating}
              onAdd={handleAdd}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">No products found.</div>
        )}
      </div>
    </div>
  );
}
