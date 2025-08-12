import api from "../axios";

export const fetchFullMerchantDetails = async (merchantId: string) => {
  const token = localStorage.getItem("token");
  try {
    const response = await api.get(`/Admin/get-merchant/${merchantId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching merchant details:", error);
    throw error;
  }
}; 