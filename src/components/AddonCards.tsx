import React from "react";
import { addons } from "../app/data/data";

interface AddOnCardsProps {
  quantities: { [key: number]: number };
  setQuantities: React.Dispatch<
    React.SetStateAction<{ [key: number]: number }>
  >;
}

const AddOnCards: React.FC<AddOnCardsProps> = ({
  quantities,
  setQuantities,
}) => {
  const handleQuantityChange = (id: number, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  const totalCost = addons.reduce(
    (sum, addon) => sum + addon.price * (quantities[addon.id] || 0),
    0
  );

  return (
    <div className="flex flex-col items-center justify-center text-pink-900">
      {/* Header */}
      <h2 className="text-3xl font-bold text-center bg-pink-100 w-full py-3 rounded-md mb-8">
        Add-ons Selection
      </h2>

      {/* Add-on Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-10 max-w-7xl">
        {addons.map((addon) => {
          const qty = quantities[addon.id] || 0;
          return (
            <div
              key={addon.id}
              className="bg-pink-50 text-pink-900 rounded-lg shadow-md p-5 flex flex-col items-center border border-pink-200 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
            >
              {/* Image */}
              <img
                src={`/addon/${addon.id}.jpg`}
                alt={addon.name}
                className="w-full h-40 object-cover rounded-md mb-4 shadow-sm"
                onError={(e) =>
                  ((e.target as HTMLImageElement).src =
                    "https://via.placeholder.com/300x200/FFF0F5/FF69B4?text=Add-on")
                }
              />

              {/* Name */}
              <h3 className="text-lg font-semibold text-center mb-1">
                {addon.name}
              </h3>

              {/* Price */}
              <p className="text-pink-700 font-bold text-lg mb-4">
                ${addon.price}
              </p>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleQuantityChange(addon.id, -1)}
                  disabled={qty === 0}
                  aria-label={`Remove one ${addon.name}`}
                  className={`
                    w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-lg
                    transition-all shadow-sm
                    ${
                      qty === 0
                        ? "bg-pink-200 cursor-not-allowed opacity-50"
                        : "bg-pink-400 hover:bg-pink-500 hover:shadow-md"
                    }
                  `}
                >
                  −
                </button>

                <span className="text-lg font-bold w-6 text-center tabular-nums">
                  {qty}
                </span>

                <button
                  onClick={() => handleQuantityChange(addon.id, 1)}
                  aria-label={`Add one ${addon.name}`}
                  className="w-9 h-9 rounded-full bg-pink-400 hover:bg-pink-500 text-white font-bold text-lg flex items-center justify-center transition-all shadow-sm hover:shadow-md"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total Cost */}
      <div className="bg-pink-100 px-8 py-4 rounded-lg text-xl font-bold text-pink-800 border border-pink-300 shadow-sm">
        Total Cost: ${totalCost.toLocaleString()}
      </div>
    </div>
  );
};

export default AddOnCards;
