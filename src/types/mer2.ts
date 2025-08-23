export interface MerchantSimple {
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
    items: MerchantSimple[];
    totalCount: number;
  };
  setMerchants: React.Dispatch<
    React.SetStateAction<{
      items: MerchantSimple[];
      totalCount: number;
    }>
  >;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}


