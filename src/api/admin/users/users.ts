// src/api/users.ts
import usersData from "../../data/users.json";
import type User  from "../../../types/user";

let inMemoryUsers: User[] = (usersData as any) as User[];

/**
 * Simulate network latency (optional)
 */
const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

export const fetchUsers = async (): Promise<User[]> => {
  await delay(200);
  // return a cloned array so callers can't mutate the source directly
  return JSON.parse(JSON.stringify(inMemoryUsers));
};

export const updateUser = async (id: string, payload: Partial<User>): Promise<User> => {
  await delay(200);
  const idx = inMemoryUsers.findIndex((u) => u.id === id);
  if (idx === -1) throw new Error("User not found");
  inMemoryUsers[idx] = { ...inMemoryUsers[idx], ...payload };
  return JSON.parse(JSON.stringify(inMemoryUsers[idx]));
};

export const addUser = async (payload: User): Promise<User> => {
  await delay(200);
  inMemoryUsers.unshift(payload);
  return JSON.parse(JSON.stringify(payload));
};

export const deleteUser = async (id: string): Promise<void> => {
  await delay(200);
  inMemoryUsers = inMemoryUsers.filter((u) => u.id !== id);
};


// later in the backend 
// src/api/users.ts
// import { User } from "../types/user";

// const API_BASE = "https://your-api-domain.com/api"; // Swagger endpoint base

// export const fetchUsers = async (): Promise<User[]> => {
//   const res = await fetch(`${API_BASE}/users`);
//   if (!res.ok) throw new Error("Failed to fetch users");
//   return await res.json();
// };

// export const updateUser = async (id: string, payload: Partial<User>): Promise<User> => {
//   const res = await fetch(`${API_BASE}/users/${id}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload),
//   });
//   if (!res.ok) throw new Error("Failed to update user");
//   return await res.json();
// };

// export const addUser = async (payload: User): Promise<User> => {
//   const res = await fetch(`${API_BASE}/users`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload),
//   });
//   if (!res.ok) throw new Error("Failed to add user");
//   return await res.json();
// };

// export const deleteUser = async (id: string): Promise<void> => {
//   const res = await fetch(`${API_BASE}/users/${id}`, {
//     method: "DELETE",
//   });
//   if (!res.ok) throw new Error("Failed to delete user");
// };
