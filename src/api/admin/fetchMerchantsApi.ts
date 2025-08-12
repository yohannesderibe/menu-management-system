// src/api/admin/fetchMerchantsApi.ts
import api from "../axios";

export const fetchMerchants = async () => {
  const response = await api.get("/Admin/get-merchants");
  return response.data;
};
 