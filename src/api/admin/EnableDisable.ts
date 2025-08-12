import api from '../axios';

export const deactivateMerchant = async (merchantId: string) => {
  try {
    const response = await api.get(`/Admin/inactive-merchants`, {
      params: { id: merchantId }, // ✅ correct way to send query params
    });
    return response.data;
  } catch (error) {
    console.error("Failed to deactivate merchant:", error);
    throw error;
  }
};

export const activateMerchant = async (merchantId: string) => {
  try {
    const response = await api.get(`/Admin/active-merchants`, {
      params: { id: merchantId }, // ✅ correct way to send query params
    });
    return response.data;
  } catch (error) {
    console.error("Failed to activate merchant:", error);
    throw error;
  }
};

// api/admin/EnableDisable.ts

export const setMerchantStatus = async (merchantId: string, isActive: boolean) => {
  const response = await api.put("/Admin/set-status", {
    merchantIds: [merchantId],
    isActive,
  });
  return response.data;
};
