import { useMenu } from "../../context/public_menu/MenuContext";
import SearchBar from "../../components/public_menu/SearchBar";
import SectionTitle from "../../components/public_menu/SectionTitle";
import CategoryRow from "../../components/public_menu/CategoryRow";
import SpecialsSlider from "../../components/public_menu/SpecialsSlider";
import FoodListSection from "../../components/public_menu/FoodListSection";
import { useNavigate } from "react-router-dom";
// import welcomeBackground from '../../assets/welcom.png';
import companyLogo from '../../assets/campanylogo.png';
import "./food-catagory.css"
import "./font.css" // adjust path if needed

const Home = () => {
  const { categories = [], specials = [], menu = [] } = useMenu();
  const navigate = useNavigate();

  // Add null checks and ensure arrays
  const safeCategories = Array.isArray(categories) ? categories : [];
  const safeMenu = Array.isArray(menu) ? menu : [];
  // const safeSpecials = Array.isArray(specials) ? specials : [];

  return (
    <div className="bg-[#f9fafb] min-h-screen px-2 py-2 sm:px-4 sm:py-3 space-y-6">
      {/* Welcome Banner */}
      <div
       className="welcome-container sm:mt-2"
      >
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white flex items-center justify-center">
            <img
              src={companyLogo}
              alt="Company Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-start">
            <span
           className="text-[18px] sm:text-[24px] leading-[135%] font-bold w-[140px] sm:w-[233px] h-[24px] sm:h-[32px] px-1 font-playfair text-white"
            >
              Welcome to Go Fresh
            </span>
           <hr className="w-[180px] sm:w-[287px] border-t border-green-200 opacity-30 my-1 h-0" />

            <span
             className="k2d-font text-xs sm:text-base"
            >
              Arif Menu
            </span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <SearchBar type="menu" />

      {/* Categories */}
      <SectionTitle
        title="Categories"
        action={
          <button
            onClick={() => navigate("/categories")}
            className="text-[12px] sm:text-[14px] px-2 py-1 btn-custom"
          >
            View All
          </button>
        }
      />
      <CategoryRow categories={categories} />

      {/* Specials */}
      <SectionTitle
        title="Our Specials"
        action={
          <button
            onClick={() => navigate("/specials")}
            className="text-[12px] sm:text-[14px] px-2 py-1 btn-custom"
          >
            View All
          </button>
        }
      />
      <SpecialsSlider items={specials} />

      {/* Food List Sections (Dynamic by Category) */}
      {safeCategories.map((category, index) => {
        const itemsInCategory = safeMenu.filter(
          (item) => item.category === category.name
        );

        if (itemsInCategory.length === 0) return null;

        return (
          <FoodListSection
            key={`${category.name}-${index}`}
            title={category.name}
            items={itemsInCategory}
          />
        );
      })}
    </div>
  );
};

export default Home;
