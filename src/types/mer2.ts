export interface Merchant {
  id: string;
  imageUrl: string;
  name: string;
  contactPerson: string;
  phoneNumber: string;
  email: string;
  addedOn: string;
  status: "Active" | "Inactive";
}

interface Props {
  merchants: {
    items: Merchant[];
    totalCount: number;
  };
  setMerchants: React.Dispatch<
    React.SetStateAction<{
      items: Merchant[];
      totalCount: number;
    }>
  >;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
} 