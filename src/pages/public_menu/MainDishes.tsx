import { useParams, useNavigate } from "react-router-dom";
import { useMenu } from "../../context/public_menu/MenuContext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useState } from "react";
import "./food-catagory.css"
import "./font.css"
const MainDish = () => {
  const { name } = useParams();
  const { menu } = useMenu();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const slugify = (text: string) =>
    text.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

  const dishes = menu.filter(
    (item) => slugify(item.category) === slugify(name || "")
  );

  const filteredDishes = query
    ? dishes.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
      )
    : dishes;

  return (
    <div className="bg-[#f9fafb] min-h-screen px-4 py-4">
      {/* Header Row: Back arrow + title + search bar */}
      <div className="flex items-center justify-between mb-4 space-x-7">
        {/* Left: Arrow + Title */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate(`/menu_dashboard`)}
            aria-label="Go back"
           className="w-[16px] h-[12px] border border-transparent flex items-center justify-center"

          >
            <ArrowBackIcon
              sx={{
                color: "rgba(5, 46, 22, 1)",
                fontSize: "inherit",
              }}
            />
          </button>

          <div className="title-container" >
            <h1
             className="title-text"
            >
              {name}
            </h1>
          </div>
        </div>

        {/* Search */}
        <div className="w-full sm:w-1/2 max-w-xs">
          <input
          
            type="text"
            placeholder="Search dishes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          className="w-full h-11 rounded-lg px-4 py-2 bg-gray-100 text-[rgba(5,46,22,1)] font-k2d font-light text-[16px] leading-[13px] focus:outline-none"

          />
        </div>
      </div>

      {/* Dishes */}
      {filteredDishes.length === 0 ? (
        <p className="text-gray-500">No items found in this category.</p>
      ) : (
        <div className="space-y-3">
          {filteredDishes.map((item) => (
            <div
              key={item.id}
              className="bg-white p-3 rounded-lg shadow-sm flex items-center gap-3 cursor-pointer"
              onClick={() => navigate(`/detail/${item.id}`)}
            >
              <img
                src={`${item.image}`}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-md"
              />
              <div className="flex justify-between w-full items-center">
                <span className="text-sm font-medium text-gray-800">
                  {item.name}
                </span>
                <span className="text-green-700 font-semibold text-sm">
                  Birr {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MainDish;
