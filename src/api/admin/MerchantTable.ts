import api from '../axios';

export interface Merchant {
  id: string;
  imageUrl: string;
  name: string;
  contactPerson: string;
  contactInfo: string;
    phoneNumber: string;
    addedOn: string;
  status: "Active" | "Inactive";
  email: string; 
  fullName?: string;
  mobilePhone?: string;
}

export interface MerchantResponse {
  items: Merchant[];
  totalCount: number;
}
// api/admin/fetchMerchants.ts
export const fetchMerchants = async (page: number, limit: number): Promise<{ items: Merchant[]; totalCount: number }> => {
  try {
    const response = await api.get(`/Admin/merchants-list?limit=${limit}&offset=${(page - 1) * limit}`);
    
    const items: Merchant[] = response.data.items.map((m: any) => ({
      id: m.id,
      imageUrl: m.imageUrl || '', // Use the correct field from response
      name: m.businessName || 'N/A',
      contactPerson: m.fullName || 'N/A',
      phoneNumber: m.mobilePhone || 'N/A', // Now correctly mapped
      email: m.email || 'N/A',
      addedOn: m.createdAt ? new Date(m.createdAt).toLocaleDateString() : 'N/A',
      status: m.isActive ? "Active" : "Inactive"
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