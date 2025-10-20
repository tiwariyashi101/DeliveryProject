import React, { useState } from "react";
import data from "./data";
import Card from "./Card";

export default function Product() {
  // shown list and original (immutable) source
  const [products, setProducts] = useState(data);
  const [originalData] = useState(data);

  // Filters (note: mealType is an array in your data -> use includes)
  const showTopRated = () => {
    const rated = originalData.filter((item) => Number(item.rating) >= 4.8);
    setProducts(rated);
  };

  const showDinner = () => {
    const dinner = originalData.filter(
      (item) =>
        Array.isArray(item.mealType) && item.mealType.includes("Dinner")
    );
    setProducts(dinner);
  };

  const showLunch = () => {
    const lunch = originalData.filter(
      (item) =>
        Array.isArray(item.mealType) && item.mealType.includes("Lunch")
    );
    setProducts(lunch);
  };

  const showBreakfast = () => {
    const breakfast = originalData.filter(
      (item) =>
        Array.isArray(item.mealType) && item.mealType.includes("Breakfast")
    );
    setProducts(breakfast);
  };

  // Sorting (handle missing price by treating as 0)
  const sortHighToLow = () => {
    const sorted = [...products].sort(
      (a, b) => (b.price ?? 0) - (a.price ?? 0)
    );
    setProducts(sorted);
  };

  const sortLowToHigh = () => {
    const sorted = [...products].sort(
      (a, b) => (a.price ?? 0) - (b.price ?? 0)
    );
    setProducts(sorted);
  };

  // Reset to original full list
  const resetFilters = () => setProducts(originalData);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-wrap gap-3 mb-6 justify-center">
        <button
          className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90"
          onClick={showTopRated}
        >
          Top Rated
        </button>

        <button
          className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90"
          onClick={showDinner}
        >
          Dinner
        </button>

        <button
          className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90"
          onClick={showLunch}
        >
          Lunch
        </button>

        <button
          className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90"
          onClick={showBreakfast}
        >
          Breakfast
        </button>

        <button
          className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90"
          onClick={sortHighToLow}
        >
          Price: High → Low
        </button>

        <button
          className="rounded bg-gray-800 px-4 py-2 text-white hover:opacity-90"
          onClick={sortLowToHigh}
        >
          Price: Low → High
        </button>

        <button
          className="rounded bg-red-600 px-4 py-2 text-white hover:opacity-90"
          onClick={resetFilters}
        >
          Reset
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <Card
            key={product.id}
            image={product.image}
            name={product.name}
            // ingredients={product.ingredients}
            mealType={product.mealType}
            price={product.price}
            oldPrice={product.oldPrice}
            badge={product.badge}
            rating={product.rating}
          />
        ))}
      </div>
    </div>
  );
}
