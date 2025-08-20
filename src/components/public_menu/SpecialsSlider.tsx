import type{ FC } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  items: { id: string; name: string; image: string; price: number }[];
}

const SpecialsSlider: FC<Props> = ({ items }) => {
  const navigate = useNavigate();

  return (
    <div className="flex space-x-4 overflow-x-auto pb-1">
      {items.map((item) => (
        <div
          key={item.id}
          className="min-w-[150px] bg-white rounded-lg shadow"
          onClick={() => navigate(`/detail/${item.id}`)}
        >
          <img
            src={`${item.image}`}
            alt={item.name}
            className="w-full h-24 object-cover rounded-t-lg"
          />
          <div className="p-2">
            <h3 className="text-sm font-semibold">{item.name}</h3>
            {/* <p className="text-green-600 text-xs font-medium">Birr {item.price}</p>*/ }
          </div>
        </div>
      ))}
    </div>
  );
};

export default SpecialsSlider;
 
