import React from "react";

interface StatCardProps {
  title: string;
  value: number;
  change?: string;
  trend: string;
  icon?: React.ReactNode;
  iconBg?: string;
  trendColor?: string;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  change, 
  trend, 
  icon, 
  iconBg, 
  trendColor 
}) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="text-gray-500 text-sm">{title}</div>
        {icon && (
          <div className={`p-2 rounded-lg ${iconBg || "bg-gray-100"}`}>
            {icon}
          </div>
        )}
      </div>
      <div className="text-2xl font-semibold text-gray-800">{value.toLocaleString()}</div>
      {change && (
        <div className={`text-sm mt-1 ${trendColor || "text-gray-500"}`}>
          {trend}
        </div>
      )}
      {!change && trend && (
        <div className={`text-sm mt-1 ${trendColor || "text-gray-500"}`}>
          {trend}
        </div>
      )}
    </div>
  );
};

export default StatCard;
