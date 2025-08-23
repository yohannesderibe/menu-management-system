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
