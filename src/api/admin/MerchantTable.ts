import api from '../axios';
import { type Merchant, type MerchantsData } from '../../types/Merchant';

// api/admin/fetchMerchants.ts
export const fetchMerchants = async (page: number, limit: number): Promise<MerchantsData> => {
  try {
    const response = await api.get(`/Admin/merchants-list?limit=${limit}&offset=${(page - 1) * limit}`);
    
    const items: Merchant[] = response.data.items.map((m: any) => ({
      id: m.id,
      username: m.username || 'N/A',
      fullName: m.fullName || 'N/A',
      imageUrl: m.imageUrl || '',
      email: m.email || 'N/A',
      businessName: m.businessName || 'N/A',
      tradeLicenseNumber: m.tradeLicenseNumber || 'N/A',
      vatRegistrationNumber: m.vatRegistrationNumber || 'N/A',
      mobilePhone: m.mobilePhone || 'N/A',
      brandName: m.brandName || 'N/A',
      description: m.description || 'N/A',
      region: m.region || 'N/A',
      city: m.city || 'N/A',
      subCity: m.subCity || 'N/A',
      latitude: m.latitude || 0,
      longitude: m.longitude || 0,
      isActive: m.isActive || false,
      createdAt: m.createdAt || 'N/A',
      status: m.isActive ? "Active" : "Inactive",
      contactPerson: m.fullName || 'N/A',
      name: m.businessName || 'N/A',
      phoneNumber: m.mobilePhone || 'N/A',
      addedOn: m.createdAt ? new Date(m.createdAt).toLocaleDateString() : 'N/A'
    }));

    return {
      items,
      totalCount: response.data.totalCount || items.length
    };
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
