import { useState, useEffect } from "react";
import { useMenu } from "../../context/public_menu/MenuContext";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

interface SearchBarProps {
  type?: "categories" | "menu" | "main";
}

const SearchBar = ({ type = "menu" }: SearchBarProps) => {
  const { menu, categories } = useMenu();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  // Dynamic placeholder based on type
  const placeholder =
    type === "categories"
      ? "Search Categories"
      : type === "main"
      ? "Search Main Dishes"
      : "Search foods, drinks, extras...";

  // Data source logic
  let data: any[] = [];
  if (type === "categories") {
    data = categories;
  } else if (type === "main") {
    data = menu.filter((item) =>
      item.category.toLowerCase() === "main dish"
    );
  } else {
    data = menu;
  }

  // Search filter
  const filtered = query
    ? data.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleResultClick = (item: any) => {
    setQuery(""); // clear search
    if (type === "categories") {
      navigate(`/categories/${encodeURIComponent(item.name)}`);
    } else {
      navigate(`/detail/${item.id}`);
    }
  };

  // ESC to close search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuery("");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Search Input */}
      <div className="relative w-full max-w-md mx-auto">
        <input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full h-11 rounded-lg px-4 py-2 focus:outline-none"
          style={{
            backgroundColor: "#f3f4f6",
            color: "rgba(5, 46, 22, 1)",
            fontFamily: "K2D",
            fontWeight: 275,
            fontSize: 16,
            lineHeight: "13px",
          }}
        />
      </div>

      {/* Fullscreen Search Overlay */}
      <AnimatePresence>
        {query && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.2 },
            }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-50 px-4 py-6 overflow-y-auto"
          >
            {/* Close header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-green-900">
                Search Results
              </h2>
              <button
                onClick={() => setQuery("")}
                className="text-gray-500 text-sm"
              >
                Close
              </button>
            </div>

            {filtered.length > 0 ? (
              <div className="space-y-3">
                {filtered.map((item: any) => (
                  <motion.div
                    key={type === "categories" ? item.name : item.id}
                    onClick={() => handleResultClick(item)}
                    className="px-4 py-3 rounded-md cursor-pointer"
                    style={{
                      backgroundColor: "rgba(212, 235, 208, 1)",
                      borderBottom: "1px solid #fff",
                    }}
                    whileTap={{ scale: 0.97 }}
                    whileHover={{ backgroundColor: "#FFFBD2" }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-800">
                        {item.name}
                      </span>
                      {type !== "categories" && (
                        <span className="text-green-700 font-bold text-sm">
                          Birr {item.price}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No results found.</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SearchBar;










