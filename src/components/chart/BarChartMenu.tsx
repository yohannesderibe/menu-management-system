import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface Props {
  data: ChartData[];
}

interface ChartData {
  month: string;
  current: number;
  previous?: number; // Made optional to match the simpler chart in the image
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white p-2 shadow rounded text-sm">
        <p className="font-medium">{payload[0].payload.month}</p>
        <p>Scans: {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const DashboardBarChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Monthly Scans</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
          >
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6b7280' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6b7280' }}
              ticks={[0, 100, 200, 300, 400]}
            />
            <Tooltip 
              content={<CustomTooltip />} 
              cursor={{ fill: "#f3f4f6" }} 
            />
            <Bar 
              dataKey="current" 
              fill="#4f46e5" 
              radius={[4, 4, 0, 0]}
              barSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between mt-2 text-xs text-gray-500 px-2">
        {data.map((item) => (
          <span key={item.month}>{item.month}</span>
        ))}
      </div>
    </div>
  );
};

export default DashboardBarChart; 