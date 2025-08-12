// src/api/admin/getMerchant.ts
import api from "../axios";

export const fetchMerchantDetail = async (merchantId: string) => {
  const token = localStorage.getItem("token"); // or use context/store
  const response = await api.get(`/Admin/get-merchant/${merchantId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
