import React from "react";
import { mealPlans } from "../app/data/data";

interface MealCardsProps {
  selectedMeals: number[];
  setSelectedMeals: React.Dispatch<React.SetStateAction<number[]>>;
  numPeople: number;
  setNumPeople: React.Dispatch<React.SetStateAction<number>>;
}

const MealCards: React.FC<MealCardsProps> = ({
  selectedMeals,
  setSelectedMeals,
  numPeople,
  setNumPeople,
}) => {
  const handleMealToggle = (id: number) => {
    setSelectedMeals((prev) =>
      prev.includes(id) ? prev.filter((mealId) => mealId !== id) : [...prev, id]
    );
  };

  const totalCost = selectedMeals.reduce((acc, mealId) => {
    const meal = mealPlans.find((m) => m.id === mealId);
    return meal ? acc + meal.price * numPeople : acc;
  }, 0);

  return (
    <div className="flex flex-col items-center justify-center text-pink-900 space-y-10">
      {/* Title */}
      <h2 className="text-3xl font-bold text-center bg-pink-100 w-full py-3 rounded-md mb-6">
        Meals Selection
      </h2>

      {/* Number of People Input */}
      <div className="flex flex-col sm:flex-row items-center gap-3 text-lg">
        <label htmlFor="numPeople" className="font-semibold text-pink-800">
          Number of People:
        </label>
        <input
          id="numPeople"
          type="number"
          min={0}
          value={numPeople}
          onChange={(e) => setNumPeople(Math.max(0, Number(e.target.value)))}
          className="w-24 px-4 py-2 text-center text-pink-900 bg-white border border-pink-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition"
          placeholder="0"
        />
      </div>

      {/* Meal Selection Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl">
        {mealPlans.map((meal) => {
          const isSelected = selectedMeals.includes(meal.id);
          return (
            <label
              key={meal.id}
              htmlFor={`meal-${meal.id}`}
              className={`
                relative cursor-pointer group
                bg-pink-50 border-2 rounded-xl p-5 w-40 flex flex-col items-center
                shadow-md transition-all duration-200
                ${
                  isSelected
                    ? "border-pink-500 ring-2 ring-pink-300 ring-offset-2"
                    : "border-pink-200 hover:border-pink-400 hover:shadow-lg"
                }
              `}
            >
              <input
                type="checkbox"
                id={`meal-${meal.id}`}
                checked={isSelected}
                onChange={() => handleMealToggle(meal.id)}
                className="sr-only"
              />

              {/* Custom Checkbox */}
              <div
                className={`
                  w-6 h-6 mb-3 rounded-md border-2 flex items-center justify-center transition
                  ${
                    isSelected
                      ? "bg-pink-500 border-pink-500"
                      : "bg-white border-pink-400 group-hover:border-pink-500"
                  }
                `}
              >
                {isSelected && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>

              {/* Meal Type */}
              <span className="font-semibold text-pink-900">{meal.type}</span>

              {/* Price */}
              <p className="text-pink-700 font-bold text-lg">${meal.price}</p>

              {/* Per Person */}
              <p className="text-xs text-pink-600 mt-1 opacity-90">
                per person
              </p>
            </label>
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

export default MealCards;
