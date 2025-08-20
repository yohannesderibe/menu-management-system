import type{ FC } from "react";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";


interface Props {
  categories: { name: string; image: string }[];
}

const CategoryRow: FC<Props> = ({ categories }) => {
  const navigate = useNavigate();

  return (
    <div className="flex space-x-4 overflow-x-auto pb-1">
      {categories.map((cat) => (
      <div
        key={cat.name}
        className="min-w-[120px] h-[80px] flex items-center justify-center cursor-pointer rounded-lg overflow-hidden relative"
        onClick={() => navigate(`/categories`)}
        style={{ background: 'rgba(255,255,255,0.05)' }}
      >
        <img
        src={cat.image}
        alt={cat.name}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: 'blur(0.3px) brightness(0.7)' }}
        />
        <span className="relative z-10 text-white font-semibold text-lg px-2 text-center">
        {cat.name}
        </span>
      </div>
      ))}
    </div>
  );
};

export default CategoryRow;
