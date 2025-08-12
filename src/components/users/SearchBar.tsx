// src/components/SearchBar.tsx
import React from "react";

interface Props {
  query: string;
  onChange: (q: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<Props> = ({ query, onChange, placeholder = "Search users..." }) => {
  return (
    <div className="flex items-center gap-2 w-full max-w-md">
      <input
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 rounded-lg border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-200"
      />
    </div>
  );
};

export default SearchBar;
