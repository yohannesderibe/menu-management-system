export default  interface User {
  id: string;
  firstName: string;
  lastName: string;
  username?: string;
  email: string;
  phone: string;
  role: string;
  status: "Active" | "Inactive";
  createdAt: string; // ISO
  avatarUrl?: string;
  address?: string;
}

export const fullName = (u: User) => `${u.firstName} ${u.lastName}`;
