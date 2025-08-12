
import api from '../axios';

export const addMerchant = async (merchantData: FormData) => {
  try {
    const response = await api.post('/Admin/add-merchants', merchantData, {
      // Do NOT set Content-Type here, Axios sets it automatically for FormData
    });
    return response.data;
  } catch (error: any) {
    console.error("📦 Backend error  here:", error.response?.data?.error);
    throw error;
  }
};



