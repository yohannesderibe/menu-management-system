// src/data/mockRolesData.ts
export interface Role {
  id: number;
  name: string;
  description: string;
  createdAt: string;
}


export const mockRolesData: Role[] = [
  {
    id: 1,
    name: "Admin",
    description: "Full system access and control",
    createdAt: "2025-07-01",
  },
  {
    id: 2,
    name: "Manager",
    description: "Can manage users, roles, and reports",
    createdAt: "2025-07-10",
  },
  {
    id: 3,
    name: "Editor",
    description: "Can edit and publish content",
    createdAt: "2025-07-15",
  },
  {
    id: 4,
    name: "Viewer",
    description: "Can only view content",
    createdAt: "2025-07-20",
  },
    {
    id: 5,
    name: "momentary",
    description: "Can only view content",
    createdAt: "2025-07-20",
    
  },
];
