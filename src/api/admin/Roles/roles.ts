import { AxiosError } from 'axios';
// import type { Role } from '../../../types/Role';
import { mockRolesData } from '../../data/mockRolesData';

// ---------- Interfaces ----------

export interface User {
  email?: string;
  name: string;
  role: string;
}

export interface LoginResponse {
  token: string;
  userName: string;
  role: string;
}

export interface MessageResponse {
  message: string;
  success?: boolean;
  code?: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
}

export interface Role {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  status?: string; // Add optional 'status' if you want to use it
  privileges?: string[];
}

// ---------- Type Guard for AxiosError ----------

function isAxiosError(error: unknown): error is AxiosError {
  return (error as AxiosError).isAxiosError !== undefined;
}

// ---------- Mock API Implementation ----------

const realApi = {
  // ------------------- ROLES SECTION (MOCK) -----------------

  async getRoles(): Promise<Role[]> {
    return mockRolesData;
  },

  async addRole(role: Role): Promise<MessageResponse> {
    mockRolesData.push({
      ...role,
      id: mockRolesData.length ? Math.max(...mockRolesData.map(r => r.id)) + 1 : 1
    });

    return {
      message: 'Role added successfully (mock)',
      success: true
    };
  },

  async deleteRole(id: number): Promise<MessageResponse> {
    const roleIndex = mockRolesData.findIndex(role => role.id === id);
    if (roleIndex > -1) {
      mockRolesData.splice(roleIndex, 1);
      console.log(`Role with ID ${id} has been removed from mock data`);
    }

    return {
      message: `Role with ID ${id} deleted successfully`,
      success: true
    };
  },

  async editRole(updatedRole: Role): Promise<MessageResponse> {
    const index = mockRolesData.findIndex(role => role.id === updatedRole.id);
    if (index !== -1) {
      mockRolesData[index] = {
        ...mockRolesData[index],
        ...updatedRole,
      };

      return {
        message: `Role with ID ${updatedRole.id} updated (mock)`,
        success: true,
      };
    }

    return {
      message: `Role with ID ${updatedRole.id} not found`,
      success: false,
    };
  },

  handleApiError(error: unknown): ErrorResponse {
    if (isAxiosError(error)) {
      if (error.response) {
        const data = error.response.data as any;
        return {
          error: data?.error || 'API Error',
          message: data?.message || 'An error occurred',
          statusCode: error.response.status
        };
      }
      return {
        error: 'Network Error',
        message: error.message,
        statusCode: 503
      };
    }
    return {
      error: 'Application Error',
      message: error instanceof Error ? error.message : 'Unknown error occurred',
      statusCode: 500
    };
  }
};

const authApi = realApi;
export default authApi;
