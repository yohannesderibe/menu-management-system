import type { AxiosError } from 'axios';
import api from '../../axios';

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

export interface CreateRoleRequest {
  roleName: string;
  roleDescription: string;
  createdAt: string;
  privilegeIds: number[];
}

export interface Privilege {
  id: number;
  name: string;
  description?: string;
}

// ---------- Type Guard for AxiosError ----------

function isAxiosError(error: unknown): error is AxiosError {
  return (error as AxiosError).isAxiosError !== undefined;
}

// ---------- Mock API Implementation ----------

const realApi = {
  // ------------------- ROLES SECTION (REAL) -----------------

  async getRoles(): Promise<Role[]> {
    try {
      const res = await api.get('/Role/all');
      const raw = Array.isArray(res.data) ? res.data : [];
      // Map backend fields to UI Role shape
      const mapped: Role[] = raw.map((r: any) => {
        const rawPriv = r.privileges ?? r.privilegeNames ?? r.privilegesList ?? [];
        let privNames: string[] = [];
        if (Array.isArray(rawPriv)) {
          if (rawPriv.length > 0 && typeof rawPriv[0] === 'object') {
            privNames = rawPriv.map((p: any) => p?.name ?? p?.privilegeName ?? String(p));
          } else if (rawPriv.length > 0 && typeof rawPriv[0] === 'number') {
            privNames = rawPriv.map((n: number) => String(n));
          } else {
            privNames = rawPriv.map((x: any) => String(x));
          }
        }
        return {
          id: r.id ?? r.roleId ?? r.Id ?? 0,
          name: r.name ?? r.roleName ?? '',
          description: r.description ?? r.roleDescription ?? '',
          createdAt: r.createdAt ?? r.CreatedAt ?? new Date().toISOString(),
          status: r.status ?? r.Status,
          privileges: privNames,
        };
      });
      return mapped;
    } catch (error) {
      throw realApi.handleApiError(error);
    }
  },

  async createRole(payload: CreateRoleRequest): Promise<any> {
    try {
      const res = await api.post('/Role/create', payload);
      return res.data;
    } catch (error) {
      throw realApi.handleApiError(error);
    }
  },

  async updateRole(roleId: number, payload: CreateRoleRequest): Promise<any> {
    try {
      const res = await api.put(`/Role/update/${roleId}`, payload);
      return res.data;
    } catch (error) {
      throw realApi.handleApiError(error);
    }
  },

  async deleteRole(roleId: number): Promise<any> {
    try {
      const res = await api.delete(`/Role/delete/${roleId}`);
      return res.data;
    } catch (error) {
      throw realApi.handleApiError(error);
    }
  },

  async getRoleDetails(roleId: number): Promise<any> {
    try {
      const res = await api.get(`/Role/details/${roleId}`);
      return res.data;
    } catch (error) {
      throw realApi.handleApiError(error);
    }
  },

  async getPrivileges(): Promise<Privilege[]> {
    try {
      const res = await api.get('/Role/privileges/all');
      const raw = Array.isArray(res.data) ? res.data : [];
      return raw.map((p: any) => ({
        id: p.id ?? p.privilegeId ?? p.Id ?? 0,
        name: p.name ?? p.privilegeName ?? '',
        description: p.description ?? p.remark ?? '',
      }));
    } catch (error) {
      throw realApi.handleApiError(error);
    }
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

const roleApi = realApi;
export default roleApi;
