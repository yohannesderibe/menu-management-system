import { useNavigate } from "react-router-dom";
import { useMenu } from "../../context/public_menu/MenuContext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchBar from "../../components/public_menu/SearchBar"; // adjust the path if needed
import "./food-catagory.css"
import "./font.css"
const Specials = () => {
  const { specials } = useMenu();
  const navigate = useNavigate();

  return (
    <div className="bg-[#f9fafb] min-h-screen px-4 py-4">
      {/* Header Row: Arrow + Title on the left, SearchBar on the right */}
      <div className="flex items-center justify-between mb-4">
        {/* Left: Arrow + Title */}
        <div className="flex items-center space-x-2">
          <button
          aria-label="Back"
            onClick={() => navigate(`/menu_dashboard`)}
            className="back-button"
          >
            <ArrowBackIcon
              sx={{
                color: "rgba(5, 46, 22, 1)",
                fontSize: "inherit",
              }}
            />
          </button>
  <div className="w-[89px] h-[22px] rotate-0 opacity-100">
               <h2 className="font-k2d font-bold text-[16px] leading-[135%] tracking-[0px] text-[#052e16]">
              Our Specials
            </h2>
          </div>
        </div>

        {/* Right: SearchBar */}
        <div className="w-1/2 max-w-xs">
          <SearchBar type="categories" />
        </div>
      </div>

      {/* Specials Grid */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {specials.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow cursor-pointer"
            onClick={() => navigate(`/detail/${item.id}`)}
          >
            <img
              src={`${item.image}`}
              alt={item.name}
              className="w-full h-24 object-cover rounded-t-lg"
            />
            <div className="p-2">
              <h3 className="text-sm font-semibold">{item.name}</h3>
              <p
              className="text-[12px] font-medium text-[#052e16]"
              >
                Birr {item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Specials;
