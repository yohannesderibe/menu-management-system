import { useParams, useNavigate } from "react-router-dom";
import { useMenu } from "../../context/public_menu/MenuContext";
import SectionTitle from "../../components/public_menu/SectionTitle";
import { useEffect, useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import "./food-catagory.css"
import "./font.css" // Assuming you have some styles for this component
const FoodDetail = () => {
  const { id } = useParams();
  const { menu } = useMenu();
  const [food, setFood] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const item = menu.find((item) => item.id === id);
    setFood(item);
  }, [id, menu]);

  if (!food) return <div className="p-4">Loading...</div>;

  const similarItems = menu.filter(
    (item) => item.category === food.category && item.id !== food.id
  );

  return (
    <div className="bg-[#f9fafb] min-h-screen px-4 py-4 space-y-4">
      {/* Image with back arrow and "Back" text positioned in top-left */}
      <div className="relative">
        <img
          src={`${food.image}`}
          alt={food.name}
          className="w-full h-48 object-cover rounded-lg"
        />

        <div
          className="absolute top-2 left-2 flex items-center bg-white bg-opacity-70 rounded-full px-2 py-1 shadow cursor-pointer"
          onClick={() => navigate(`/menu_dashboard`)}
        >
          <ArrowBackIcon
            sx={{
              color: "rgba(5, 46, 22, 1)",
              fontSize: "20px",
            }}
          />
          <span className="food-title"
          >
            Back
          </span>
        </div>
      </div>

      {/* Food Title and Price */}
<div className="flex justify-between items-center">
  <h1
  className="food-title"
  >
    {food.name}
  </h1>
  
  <p
    className="food-price"
  >
    Birr {food.price}
  </p>
</div>


      {/* Description */}
     <p className="food-description">
  {food.description}
</p>


      {/* Similar Items */}
      {similarItems.length > 0 && (
        <>
          <SectionTitle title="Similar Foods" />
          <div className="space-y-2">
            {similarItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-2 rounded-lg shadow-sm"
              >
                <div className="flex items-center">
                  <img
                    src={`${item.image}`}
                    alt={item.name}
                    className="w-12 h-12 rounded-md object-cover"
                  />
                  <span className="ml-3 text-sm font-medium">{item.name}</span>
                </div>
                <span className="text-green-600 font-medium text-sm">
                  Birr {item.price}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default FoodDetail;
