import { useNavigate } from "react-router-dom";
import { useMenu } from "../../context/public_menu/MenuContext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchBar from "../../components/public_menu/SearchBar"; // Adjust path if needed
import "./food-catagory.css"
const Categories = () => {
  const { categories } = useMenu();
  const navigate = useNavigate();

  return (
    <div className="bg-[#f9fafb] min-h-screen px-4 py-4">
      {/* Header Row: Back arrow + title on left, SearchBar on right */}
      <div className="flex items-center justify-between mb-4">
        {/* Left: Arrow + Title */}
        <div className="flex items-center space-x-2">
          <button
          aria-label="Back"
            onClick={() => navigate(-1)}
          className="back-button"
          >
            <ArrowBackIcon
              sx={{
                color: "rgba(5, 46, 22, 1)",
                fontSize: "inherit",
              }}
            />
          </button>

          <div
            sx={{
              width: 89,
              height: 22,
              transform: "rotate(0deg)",
              opacity: 1,
            }}
          >
            <h2
              className="categories-title"
            >
              Categories
            </h2>
          </div>
        </div>

        {/* Right: SearchBar */}
        <div className="w-1/2 max-w-xs">
       <SearchBar type="categories" />
        </div>
      </div>

      {/* Category grid */}
      <div className="grid grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="relative rounded-lg overflow-hidden h-28 shadow cursor-pointer"
            onClick={() =>
              navigate(`/categories/${encodeURIComponent(cat.name)}`)
            }
          >
            <img
              src={`${cat.image}`}
              alt={cat.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {cat.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
