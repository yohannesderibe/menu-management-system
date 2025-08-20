import type { FC } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  title: string;
  items: { id: string; name: string; image: string; price: number; description?: string }[];
}

const FoodListSection: FC<Props> = ({ title, items }) => {
  const navigate = useNavigate();

  return (
    <div className="mt-5">
      <h3
        className="text-sm font-semibold mb-2"
        style={{
          fontFamily: "Playfair Display, serif",
          fontWeight: 400,
          fontStyle: "normal",
          fontSize: "16px",
          lineHeight: "1.35",
          letterSpacing: "0",
        }}
      >
        {title}
      </h3>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white flex items-center justify-between p-4 rounded-lg shadow-sm cursor-pointer"
            style={{
              minHeight: "72px",
              fontFamily: "Playfair Display, serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "16px",
              lineHeight: "1.35",
              letterSpacing: "0",
            }}
            onClick={() => navigate(`/detail/${item.id}`)}
          >
            <img
              src={`${item.image}`}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-4lg"
            />
            <div className="ml-4 flex-1">
              <h4
                className="text-sm font-medium"
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "16px",
                  lineHeight: "1.35",
                  letterSpacing: "0",
                }}
              >
                {item.name}
              </h4>
              {item.description && (
                <p
                  className="text-xs text-gray-500 mt-1"
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "16px",
                    lineHeight: "1.35",
                    letterSpacing: "0",
                  }}
                >
                  {item.description}
                </p>
              )}
            </div>
            <div
              className="font-semibold text-sm"
              style={{
                color: "rgba(5, 46, 22, 1)",
                fontFamily: "Playfair Display, serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "16px",
                lineHeight: "1.35",
                letterSpacing: "0",
              }}
            >
              Birr {item.price}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodListSection;
