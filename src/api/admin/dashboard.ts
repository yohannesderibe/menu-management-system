import axios from "../axios"; // or your configured axios

export const getDashboardMetrics = async (token: string) => {
  const res = await axios.get("/admin-dashboard/metrics", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const getHistoricalData = async (
  granularity: "Weekly" | "Monthly",
  token: string
) => {
  const res = await axios.get(`/admin-dashboard/historical-data`, {
    params: { granularity },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
