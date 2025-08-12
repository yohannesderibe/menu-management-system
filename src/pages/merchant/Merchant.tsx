import { useEffect, useState } from "react";
import StatCard from "../../components/cards/StatCard";
import DashboardBarChart from "../../components/chart/BarChartMenu";
import { getDashboardData } from "../../api/merchant/MerchantDash";
import Top from '../../components/bars/merchant/Navbar';
import { useAuth } from "../../context/AuthContext";
import styles from "./Dashboard.module.css";

 

interface Stat {
  title: string;
  value: number;
  change: string;
  trend: "up" | "down";
}

interface DashboardChartData {
  label: string;
  current: number;
  previous: number;
}

interface DashboardData {
  name: string;
  stats: Stat[];
  monthly: DashboardChartData[];
  weekly: DashboardChartData[];
}

const Dashboard = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const { user } = useAuth();

  // useEffect(() => {
  //   getDashboardData().then(setData);
  // }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getDashboardData();
        // Type assertion to handle the API response
        const dashboardData = response as DashboardData;
        setData(dashboardData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setData(null);
      }
    };
    
    fetchData();
  }, []);
  if (!data) return <div>Loading...</div>;
  const { stats, monthly, weekly } = data;

  return (
    <div className="space-y-6">
      <div className="py-4">
      <Top currentStep={0} />
      </div>
        <div 
        className={styles.banner}
  // style={{ "--banner-image": `url(${banner})` } as React.CSSProperties}
        role="img"
        aria-label="Welcome banner"
      >
      
        <div className=" bg-opacity-40 p-4 rounded-lg">
          <h3 className="text-lg  text-white-600">Hey  {user?.name ?? "User unknown"}👋</h3>
          <h2 className="text-2xl font-bold  text-white-600">Welcome to Arif Menu</h2>
          <p className="text-sm text-white-600">Welcome to Arif Menu — where 
            managing menus for all our Merchants becomes 
            simple, organized, and stress-free.<br/>
            Stay focused, stay efficient, and deliver 
            excellence every day.</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold mb-2">Monthly Scans</h3>
          <DashboardBarChart data={monthly.map((m) => ({ month: m.label, current: m.current, previous: m.previous }))} />
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold mb-2">Weekly Scans</h3>
          <DashboardBarChart data={weekly.map((w) => ({ month: w.label, current: w.current, previous: w.previous }))} />
        </div>
      </div>
    </div>

  );
};

export default Dashboard;
