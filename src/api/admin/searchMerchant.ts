// src/api/admin/searchMerchant.ts
import api from "../axios";

// Try primary endpoint; on 404 fall back to an alternative path
export const searchMerchantByName = async (name: string) => {
  try {
    const response = await api.get("/Admin/search-merchants", {
      params: { businessName: name },
    });
    return response.data;
  } catch (error: any) {
    if (error?.response?.status === 404) {
      // Fallback to alternative endpoint naming if available in backend
      const alt = await api.get("/Admin/search-merchants", {
        params: { businessName: name, name },
      });
      return alt.data;
    }
    throw error;
  }
};
