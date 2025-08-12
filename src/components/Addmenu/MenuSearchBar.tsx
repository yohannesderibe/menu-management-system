import React from "react";

interface Props {
  searchTerm: string;
  onChange: (value: string) => void;
}

const MenuSearchBar: React.FC<Props> = ({ searchTerm, onChange }) => (
  <input
    type="text"
    placeholder="Search menu items"
    value={searchTerm}
    onChange={(e) => onChange(e.target.value)}
    className="w-full md:w-80 px-4 py-2 border rounded-full bg-gray-100 shadow-sm focus:ring-primary  focus:outline-none focus:ring-2 focus:ring-green-400"
  />
);

export default MenuSearchBar;
