import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// import { ChartData } from "../../types";

interface Props {
  data: ChartData[];
}

interface ChartData {
  month: string;
  current: number;
  previous: number;
}


const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white p-2 shadow rounded text-sm">
        <p>{payload[0].payload.month}</p>
        <p>Current: ${payload[0].value}k</p>
        <p>Previous: ${payload[1].value}k</p>
      </div>
    );
  }
  return null;
};

const DashboardBarChart: React.FC<Props> = ({ data }) => {
  return (
  <ResponsiveContainer width="100%" height={350}>
  <BarChart data={data} barGap={8}>
    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
    <YAxis tick={{ fontSize: 12 }} />
    <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f3f4f6" }} />
    <Bar dataKey="current" fill="#3b82f6" radius={[6, 6, 0, 0]} />
    <Bar dataKey="previous" fill="#d1d5db" radius={[6, 6, 0, 0]} />
  
  </BarChart>
</ResponsiveContainer>
  );
};

export default DashboardBarChart;
