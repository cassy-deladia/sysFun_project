import React from "react";
import { rooms } from "../app/data/data";

interface CardsProps {
  quantities: { [key: number]: number };
  setQuantities: React.Dispatch<
    React.SetStateAction<{ [key: number]: number }>
  >;
}

const Cards: React.FC<CardsProps> = ({ quantities, setQuantities }) => {
  const handleQuantityChange = (id: number, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  const totalCost = rooms.reduce(
    (sum, room) => sum + room.price * (quantities[room.id] || 0),
    0
  );

  return (
    <div className="flex flex-col items-center justify-center text-pink-900">
      {/* Header */}
      <h2 className="text-3xl font-bold text-center bg-pink-100 w-full py-3 rounded-md mb-8">
        Venue Room Selection
      </h2>

      {/* Room Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-10 max-w-7xl">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="bg-pink-50 text-pink-900 rounded-lg shadow-md p-5 flex flex-col items-center border border-pink-200 transition-transform hover:scale-[1.02]"
          >
            {/* Room Image */}
            <img
              src={`/room/${room.id}.jpg`}
              alt={room.name}
              className="w-full h-40 object-cover rounded-md mb-4 shadow-sm"
              onError={(e) =>
                ((e.target as HTMLImageElement).src =
                  "https://via.placeholder.com/300x200/FFF0F5/FF69B4?text=Room+Image")
              }
            />

            {/* Room Name */}
            <h3 className="text-lg font-semibold text-center mb-1">
              {room.name}
            </h3>

            {/* Capacity */}
            <p className="text-sm text-pink-600 font-medium mb-2">
              Capacity: {room.capacity} people
            </p>

            {/* Price */}
            <p className="text-pink-700 font-bold text-lg mb-4">
              ${room.price}
            </p>

            {/* Quantity Controls */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleQuantityChange(room.id, -1)}
                aria-label="Decrease quantity"
                className="bg-pink-400 hover:bg-pink-500 text-white rounded-full w-9 h-9 flex items-center justify-center transition shadow-sm"
              >
                −
              </button>
              <span className="text-lg font-bold w-6 text-center">
                {quantities[room.id] || 0}
              </span>
              <button
                onClick={() => handleQuantityChange(room.id, 1)}
                aria-label="Increase quantity"
                className="bg-pink-400 hover:bg-pink-500 text-white rounded-full w-9 h-9 flex items-center justify-center transition shadow-sm"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total Cost */}
      <div className="bg-pink-100 px-8 py-4 rounded-lg text-xl font-bold text-pink-800 border border-pink-300 shadow-sm">
        Total Cost: ${totalCost.toLocaleString()}
      </div>
    </div>
  );
};

export default Cards;
