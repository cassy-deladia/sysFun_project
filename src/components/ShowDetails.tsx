import React from "react";
import { rooms, addons, mealPlans } from "../app/data/data";

interface ShowDetailsProps {
  roomQuantities: { [key: number]: number };
  addonQuantities: { [key: number]: number };
  selectedMeals: number[];
  numPeople: number;
  onClose: () => void;
}

const ShowDetails: React.FC<ShowDetailsProps> = ({
  roomQuantities,
  addonQuantities,
  selectedMeals,
  numPeople,
  onClose,
}) => {
  // === Calculate Details ===
  const roomDetails = Object.entries(roomQuantities)
    .filter(([_, qty]) => qty > 0)
    .map(([id, qty]) => {
      const room = rooms.find((r) => r.id === Number(id));
      return room
        ? {
            name: room.name,
            capacity: room.capacity,
            unitCost: room.price,
            quantity: qty,
            total: room.price * qty,
          }
        : null;
    })
    .filter(Boolean);

  const addonDetails = Object.entries(addonQuantities)
    .filter(([_, qty]) => qty > 0)
    .map(([id, qty]) => {
      const addon = addons.find((a) => a.id === Number(id));
      return addon
        ? {
            name: addon.name,
            unitCost: addon.price,
            quantity: qty,
            total: addon.price * qty,
          }
        : null;
    })
    .filter(Boolean);

  const mealDetails = mealPlans
    .filter((m) => selectedMeals.includes(m.id))
    .map((meal) => ({
      name: meal.type,
      unitCost: meal.price,
      quantity: `For ${numPeople} people`,
      total: meal.price * numPeople,
    }));

  const totalCost = [...roomDetails, ...addonDetails, ...mealDetails].reduce(
    (sum, item) => sum + item.total,
    0
  );

  const hasSelections =
    roomDetails.length > 0 || addonDetails.length > 0 || mealDetails.length > 0;

  return (
    <div
      className="fixed inset-0 bg-pink-900/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="summary-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-pink-100 px-8 py-6 rounded-t-2xl text-center">
          <h2 id="summary-title" className="text-3xl font-bold text-pink-900">
            Event Cost Summary
          </h2>
          <p className="text-pink-700 mt-2">Your complete breakdown</p>
        </div>

        {/* Total Cost */}
        <div className="text-center py-6 bg-pink-50 border-b border-pink-200">
          <p className="text-lg font-medium text-pink-700">Total Cost</p>
          <p className="text-4xl font-extrabold text-pink-800">
            ${totalCost.toLocaleString()}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {hasSelections ? (
            <>
              {/* Rooms */}
              {roomDetails.length > 0 && (
                <section>
                  <h3 className="text-xl font-bold text-pink-800 mb-3">
                    Rooms
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-pink-200">
                    <table className="w-full text-sm">
                      <thead className="bg-pink-100 text-pink-800">
                        <tr>
                          <th className="px-4 py-3 text-left">Room</th>
                          <th className="px-4 py-3 text-center">Capacity</th>
                          <th className="px-4 py-3 text-center">Unit Cost</th>
                          <th className="px-4 py-3 text-center">Qty</th>
                          <th className="px-4 py-3 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {roomDetails.map((item, i) => (
                          <tr
                            key={i}
                            className="border-t border-pink-100 hover:bg-pink-50 transition"
                          >
                            <td className="px-4 py-3 font-medium">
                              {item.name}
                            </td>
                            <td className="px-4 py-3 text-center text-pink-600">
                              {item.capacity}
                            </td>
                            <td className="px-4 py-3 text-center">
                              ${item.unitCost.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-center font-semibold">
                              {item.quantity}
                            </td>
                            <td className="px-4 py-3 text-right font-bold text-pink-700">
                              ${item.total.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Add-ons */}
              {addonDetails.length > 0 && (
                <section>
                  <h3 className="text-xl font-bold text-pink-800 mb-3">
                    Add-ons
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-pink-200">
                    <table className="w-full text-sm">
                      <thead className="bg-pink-100 text-pink-800">
                        <tr>
                          <th className="px-4 py-3 text-left">Add-on</th>
                          <th className="px-4 py-3 text-center">Unit Cost</th>
                          <th className="px-4 py-3 text-center">Qty</th>
                          <th className="px-4 py-3 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {addonDetails.map((item, i) => (
                          <tr
                            key={i}
                            className="border-t border-pink-100 hover:bg-pink-50 transition"
                          >
                            <td className="px-4 py-3 font-medium">
                              {item.name}
                            </td>
                            <td className="px-4 py-3 text-center">
                              ${item.unitCost.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-center font-semibold">
                              {item.quantity}
                            </td>
                            <td className="px-4 py-3 text-right font-bold text-pink-700">
                              ${item.total.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Meals */}
              {mealDetails.length > 0 && (
                <section>
                  <h3 className="text-xl font-bold text-pink-800 mb-3">
                    Meals
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-pink-200">
                    <table className="w-full text-sm">
                      <thead className="bg-pink-100 text-pink-800">
                        <tr>
                          <th className="px-4 py-3 text-left">Meal Type</th>
                          <th className="px-4 py-3 text-center">Per Person</th>
                          <th className="px-4 py-3 text-center">People</th>
                          <th className="px-4 py-3 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mealDetails.map((item, i) => (
                          <tr
                            key={i}
                            className="border-t border-pink-100 hover:bg-pink-50 transition"
                          >
                            <td className="px-4 py-3 font-medium">
                              {item.name}
                            </td>
                            <td className="px-4 py-3 text-center">
                              ${item.unitCost.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-center font-semibold">
                              {numPeople}
                            </td>
                            <td className="px-4 py-3 text-right font-bold text-pink-700">
                              ${item.total.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </>
          ) : (
            <div className="text-center py-12 text-pink-600">
              <p className="text-lg">No items selected yet.</p>
              <p className="text-sm mt-2">
                Go back and choose rooms, add-ons, or meals.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-pink-50 px-6 py-5 rounded-b-2xl border-t border-pink-200">
          <div className="flex justify-center">
            <button
              onClick={onClose}
              className="bg-pink-500 hover:bg-pink-600 text-white font-bold px-8 py-3 rounded-lg transition shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-pink-300"
              aria-label="Close summary"
            >
              Close Summary
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowDetails;
