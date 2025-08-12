import React from "react";

interface Props {
  status: "Available" | "Unavailable";
}

const StatusBadge: React.FC<Props> = ({ status }) => {
  const isAvailable = status === "Available";

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-semibold ${
        isAvailable
          ? "bg-green-100 text-green-800"
          : "bg-red-100 text-red-800"
      }`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
