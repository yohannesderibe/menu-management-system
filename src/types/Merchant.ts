// types/Merchant.ts
export interface Merchant {
  id: string;
  username: string;
  fullName: string;
  imageUrl: string;
  email: string;
  businessName: string;
  tradeLicenseNumber: string;
  vatRegistrationNumber: string;
  mobilePhone: string;
  brandName: string;
  description: string;
  region: string;
  city: string;
  subCity: string;
  latitude: number;
  longitude: number;
  isActive: boolean;
  createdAt: string;
  // For table display only
  status?: "Active" | "Inactive";
  contactPerson?: string; // Alias for fullName
  contactInfo?: string;   // Alias for mobilePhone
  name: string;         // Alias for businessName
  phoneNumber?: string;  // Alias for mobilePhone for table display
  addedOn?: string;      // Alias for createdAt for table display
}

export interface MerchantsData {
  items: Merchant[];
  totalCount: number;
}


export interface MerchantTableProps {
  merchants: MerchantsData;
  setMerchants: React.Dispatch<React.SetStateAction<MerchantsData>>;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  pageSize?: number;
  setPageSize?: (size: number) => void;
}