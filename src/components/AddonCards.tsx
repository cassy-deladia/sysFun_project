import React from "react";
import { addons } from "../app/data/data";

interface AddOnCardsProps {
  quantities: { [key: number]: number };
  setQuantities: React.Dispatch<
    React.SetStateAction<{ [key: number]: number }>
  >;
}

const Cards: React.FC<AddOnCardsProps> = ({ quantities, setQuantities }) => {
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
      {/* Header – light pink background */}
      <h2 className="text-3xl font-bold text-center bg-pink-100 w-full py-3 rounded-md">
        Venue Room Selection
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
        {addons.map((addon) => (
          <div
            key={addon.id}
            className="bg-pink-50 text-pink-900 rounded-lg shadow-md p-4 flex flex-col items-center w-64 border border-pink-200"
          >
            <img
              src={`/addon/${addon.id}.jpg`}
              alt={addon.name}
              className="w-full h-36 object-cover rounded-md mb-4"
              onError={(e) =>
                ((e.target as HTMLImageElement).src =
                  "https://via.placeholder.com/300x200?text=Room")
              }
            />
            <h3 className="text-lg font-semibold text-center">{addon.name}</h3>
            <p className="text-pink-600 font-bold mb-3">${addon.price}</p>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleQuantityChange(addon.id, -1)}
                className="bg-pink-400 hover:bg-pink-500 text-white rounded-full w-8 h-8 transition"
              >
                –
              </button>
              <span className="text-lg font-semibold w-4 text-center">
                {quantities[addon.id] || 0}
              </span>
              <button
                onClick={() => handleQuantityChange(addon.id, 1)}
                className="bg-pink-400 hover:bg-pink-500 text-white rounded-full w-8 h-8 transition"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total cost box – soft pink */}
      <div className="bg-pink-100 px-6 py-3 rounded-lg text-xl font-semibold text-pink-800 border border-pink-300">
        Total Cost: ${totalCost.toLocaleString()}
      </div>
    </div>
  );
};

export default Cards;
