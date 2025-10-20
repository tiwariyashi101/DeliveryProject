import React, { useState } from "react";


// ✅ PizzaCard Component
const PizzaCard = () => {
  const [selectedVariant, setSelectedVariant] = useState("Regular");
  const [selectedBase, setSelectedBase] = useState(null);
  const [price, setPrice] = useState(255);
  const [added, setAdded] = useState(false);

  const variants = [
    { name: "Regular (serves 1, 17.7 Cm)", price: 255 },
    { name: "Medium (serves 2, 24.5 Cm)", price: 595 },
    { name: "Large (serves 4, 33 Cm)", price: 765 },
    { name: "The Giant (serves 8, 45.7 Cm)", price: 1095 },
    { name: "The Monster (serves 12, 61 Cm)", price: 1750 },
  ];

  const baseOptions = [
    { name: "Double Burst", price: 79 },
    { name: "Ultra Thin Crust Pizza – Regular Pizza", price: 20 },
  ];

  const handleVariantChange = (variant) => {
    setSelectedVariant(variant.name);
    setPrice(variant.price + (selectedBase ? selectedBase.price : 0));
  };

  const handleBaseChange = (base) => {
    if (selectedBase?.name === base.name) {
      setSelectedBase(null);
      setPrice((prev) => prev - base.price);
    } else {
      if (selectedBase) setPrice((prev) => prev - selectedBase.price);
      setSelectedBase(base);
      setPrice((prev) => prev + base.price);
    }
  };

  const handleAddToCart = () => {
    const pizzaItem = {
      name: "Farm Villa Pizza",
      variant: selectedVariant,
      base: selectedBase ? selectedBase.name : "Regular Base",
      price,
    };
    console.log("Added to Cart:", pizzaItem);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="w-screen h-screen bg-gradient-to-r from-black via-gray-900 to-black flex items-center justify-center p-0">
      <div className="flex flex-col md:flex-row w-full h-full bg-white text-gray-800 overflow-hidden">
        {/* Left - Pizza Image */}
        <div className="md:w-1/2 w-full h-1/2 md:h-full">
          <img
            src="https://lapinozpizza.in/images/menu-images/FarmVilla.jpg"
            alt="Farm Villa Pizza"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right - Details */}
        <div className="md:w-1/2 w-full h-1/2 md:h-full p-8 flex flex-col gap-5 overflow-y-auto">
          <h2 className="text-3xl font-bold text-green-700">Farm Villa Pizza</h2>
          <p className="text-base text-gray-600 leading-relaxed">
            The freshness of capsicum, tomatoes, with the flavour of paneer and red paprika topped with cheese.
          </p>

          <span className="text-green-600 font-semibold bg-green-100 px-3 py-1 rounded-full w-fit text-sm">
            Bestseller
          </span>

          {/* Variants */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2 text-lg">Choose Your Size</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {variants.map((variant) => (
                <button
                  key={variant.name}
                  onClick={() => handleVariantChange(variant)}
                  className={`border rounded-lg p-3 text-sm text-left transition-all duration-200 ${
                    selectedVariant === variant.name
                      ? "border-green-600 bg-green-50"
                      : "border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  <p className="font-medium">{variant.name}</p>
                  <p className="font-semibold text-green-700">₹ {variant.price}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Upgrade Base */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2 text-lg">
              Upgrade Your Base – {selectedVariant.split(" ")[0]}
            </h3>
            {baseOptions.map((base) => (
              <label
                key={base.name}
                className="flex items-center justify-between border rounded-lg px-4 py-3 mb-2 cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={selectedBase?.name === base.name}
                    onChange={() => handleBaseChange(base)}
                    className="accent-green-600 w-5 h-5"
                  />
                  <span className="font-medium">{base.name}</span>
                </div>
                <span className="text-green-700 font-semibold">₹ {base.price}</span>
              </label>
            ))}
          </div>

          {/* Add to Cart & Price */}
          <div className="flex items-center justify-between border-t pt-5 mt-auto">
            {/* Button Left */}
            <button
              onClick={handleAddToCart}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold text-lg transition-all"
            >
              {added ? "✅ Added!" : "ADD TO CART"}
            </button>

            {/* Price Right */}
            <span className="text-2xl font-bold text-green-700">₹ {price}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;
