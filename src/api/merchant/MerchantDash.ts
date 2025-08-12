import Api from "../axios";

const getDayLabel = (isoDate: string) => {
  const day = new Date(isoDate).getDay();
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][day];
};

const getMonthLabel = (monthStr: string) => {
  const [year, month] = monthStr.split("-");
  return new Date(+year, +month - 1).toLocaleString("default", { month: "short" });
};

export const getDashboardData = async () => {
  const res = await Api.get("/MerchantDashboard/overview");
  const data = res.data;

  const stats = [
    {
      title: "Total Lifetime QR Scans",
      value: data.totalScans,
      change: "",
      trend: "up",
    },
    {
      title: "Total Scans This Month",
      value: data.thisMonthScans,
      change: `${data.monthlyGrowthPercentage}%`,
      trend: data.monthlyGrowthPercentage >= 0 ? "up" : "down",
    },
    {
      title: "Total Scans Today",
      value: data.todayScans,
      change: "",
      trend: "up",
    },
    {
      title: "Total Menus",
      value: data.totalMenus,
      change: "",
      trend: "up",
    },
  ];

  const weekly = data.weeklyChart.map((item: { date: string; count: any; }) => ({
    label: getDayLabel(item.date),
    current: item.count,
    previous: 0,
  }));

  const monthly = data.monthlyChart.map((item: { month: string; count: any; }) => ({
    label: getMonthLabel(item.month),
    current: item.count,
    previous: 0,
  }));

  return {
    name: "Merchant", // You can replace this with dynamic name later
    stats,
    weekly,
    monthly,
  };
};
