import React from "react";

interface NavbarProps {
  onShowDetails?: () => void;
  onShowVenue?: () => void;
  onShowAddOns?: () => void;
  onShowMeals?: () => void;
  activeSection?: "venue" | "addons" | "meals"; // Optional: to highlight active tab
}

const Navbar: React.FC<NavbarProps> = ({
  onShowDetails,
  onShowVenue,
  onShowAddOns,
  onShowMeals,
  activeSection,
}) => {
  return (
    <nav className="w-full bg-pink-100 text-pink-900 flex items-center justify-between px-6 py-4 shadow-sm border-b border-pink-200">
      {/* Left: App Name */}
      <div className="text-xl font-bold tracking-tight">
        Conference Expense Planner
      </div>

      {/* Middle: Navigation Links */}
      <div className="hidden md:flex items-center space-x-10 lg:space-x-16 text-base font-medium">
        <button
          onClick={onShowVenue}
          className={`
            px-3 py-1 rounded-md transition-all duration-200
            ${
              activeSection === "venue"
                ? "bg-pink-200 text-pink-800 font-semibold shadow-sm"
                : "hover:bg-pink-50 hover:text-pink-700"
            }
          `}
        >
          Venue
        </button>

        <button
          onClick={onShowAddOns}
          className={`
            px-3 py-1 rounded-md transition-all duration-200
            ${
              activeSection === "addons"
                ? "bg-pink-200 text-pink-800 font-semibold shadow-sm"
                : "hover:bg-pink-50 hover:text-pink-性能700"
            }
          `}
        >
          Add-ons
        </button>

        <button
          onClick={onShowMeals}
          className={`
            px-3 py-1 rounded-md transition-all duration-200
            ${
              activeSection === "meals"
                ? "bg-pink-200 text-pink-800 font-semibold shadow-sm"
                : "hover:bg-pink-50 hover:text-pink-700"
            }
          `}
        >
          Meals
        </button>
      </div>

      {/* Right: Show Details Button */}
      <div>
        <button
          onClick={onShowDetails}
          className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-5 py-2 rounded-lg transition shadow-md hover:shadow-lg"
        >
          Show Details
        </button>
      </div>

      {/* Mobile Menu (Optional – you can expand later) */}
      <div className="md:hidden">
        <button className="text-pink-700 hover:text-pink-900">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
