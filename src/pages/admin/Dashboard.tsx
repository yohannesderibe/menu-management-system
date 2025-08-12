

// import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { getDashboardMetrics, getHistoricalData } from "../../api/admin/dashboard";
import StatCard from "../../components/cards/StatCard";
import DashboardBarChart from "../../components/chart/BarChart";
import { useAuth } from "../../context/AuthContext";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import PeopleIcon from "@mui/icons-material/People";

export interface Stat {
  title: string;
  value: number;
  change?: string;
  trend: string;
  icon?: React.ReactNode;
  iconBg?: string;
  trendColor?: string;
}

export interface ChartData {
  month: string;
  current: number;
  previous: number;
}

export interface Deal {
  product: string;
  location: string;
  datetime: string;
  piece: number;
  amount: string;
  status: string;
}

const Dashboard: React.FC = () => {
  const { user, token } = useAuth();
  const [stats, setStats] = useState<Stat[]>([]);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [, setDeals] = useState<Deal[]>([]);
  const [granularity, setGranularity] = useState<"Weekly" | "Monthly">("Monthly");


useEffect(() => {
  const loadDashboard = async () => {
    if (!token) return;

    try {
      const [metricsData, historicalData] = await Promise.all([
        getDashboardMetrics(token),
        getHistoricalData(granularity, token),
      ]);

      console.log("📊 Metrics Data:", metricsData);
      console.log("📈 Historical Chart Data:", historicalData);

      // 🛠️ Fix: Transform historicalData into correct format
      const formattedChartData = (historicalData.data || []).map((item: any) => ({
        month: item.date || item.month, // <-- match the key from backend to `month`
        current: item.current ?? item.amount ?? 0,
        previous: item.previous ?? item.lastAmount ?? 0,
      }));

      setStats([
        {
          title: "Total Merchants",
          value: metricsData.totalMerchants,
          icon: <PeopleIcon className="text-purple-600" fontSize="large" />,
          iconBg: "bg-purple-100",
          trend: `+${metricsData.merchantsAddedThisMonth} this month`,
          trendColor: "text-green-500",
        },
        {
          title: "Active Merchants",
          value: metricsData.activeMerchants,
          icon: <ShowChartIcon className="text-green-600" fontSize="large" />,
          iconBg: "bg-green-100",
          trend:
            metricsData.activeMerchants > 0 ? "All active" : "No active merchants",
          trendColor:
            metricsData.activeMerchants > 0 ? "text-green-500" : "text-red-500",
        },
        {
          title: "Inactive Merchants",
          value: metricsData.inActiveMerchants,
          icon: <AccessTimeIcon className="text-red-600" fontSize="large" />,
          iconBg: "bg-red-100",
          trend:
            metricsData.inActiveMerchants === 0
              ? "No inactive"
              : `${metricsData.inActiveMerchants} inactive`,
          trendColor:
            metricsData.inActiveMerchants === 0 ? "text-green-500" : "text-red-500",
        },
        {
          title: "Merchants This Year",
          value: metricsData.merchantsAddedThisYear,
          icon: <Inventory2Icon className="text-yellow-600" fontSize="large" />,
          iconBg: "bg-yellow-100",
          trend: `${metricsData.merchantsAddedThisYear} added this year`,
          trendColor: "text-green-500",
        },
      ]);

      setChartData(formattedChartData);
      setDeals(metricsData.deals ?? []);
    } catch (error) {
      console.error("❌ Failed to load dashboard", error);
    }
  };

  loadDashboard();
}, [token, granularity]);





  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Hey {user?.name ?? "Merchant"} 👋</h2>

      {/* 📊 Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>
      <div className="flex justify-end">
  <select
    value={granularity}
    onChange={(e) => setGranularity(e.target.value as "Weekly" | "Monthly")}
    className="border border-gray-300 rounded px-3 py-1 text-sm"
    aria-label="chosse a time period"
  >
    <option value="Monthly">Monthly</option>
    <option value="Weekly">Weekly</option>
  </select>
</div>


      {/* 📈 Bar Chart */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        
        <DashboardBarChart data={chartData} />
      </div>

      {/* 📋 Deal Details Table */}
      {/* <div>
        <h3 className="text-lg font-semibold mb-2">Deals Details</h3>
        <ReusableTable
          columns={[
            { label: "Product Name", key: "product" },
            { label: "Location", key: "location" },
            { label: "Date - Time", key: "datetime" },
            { label: "Piece", key: "piece", align: "center" },
            { label: "Amount", key: "amount", align: "right" },
            { label: "Status", key: "status", align: "center" }
          ]}
          data={deals}
          renderRow={(row, i) => (
            <tr key={i} className="border-b hover:bg-gray-50 transition">
              <td className="py-4">{row.product}</td>
              <td className="py-4">{row.location}</td>
              <td className="py-4">{row.datetime}</td>
              <td className="text-center py-4">{row.piece}</td>
              <td className="text-right py-4">{row.amount}</td>
              <td className="text-center py-4">
                <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                  {row.status}
                </span>
              </td>
            </tr>
          )}
        />
      </div> */}
    </div>
  );
};

export default Dashboard;
