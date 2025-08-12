import React from "react";

interface Props {
  filterStatus: string;
  onChange: (value: string) => void;
}

const MenuFilter: React.FC<Props> = ({ filterStatus, onChange }) => (
  <select
    value={filterStatus}
    onChange={(e) => onChange(e.target.value)}
    className="ml-2 px-4 py-2 border rounded-md shadow-sm"
    aria-label="filterStatus"
  >
    <option value="">All</option>
    <option value="Available">Available</option>
    <option value="Unavailable">Unavailable</option>
  </select>
);

export default MenuFilter;
