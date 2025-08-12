// src/api/categoryApi.ts
import api from '../axios';

export interface Category {
  id?: string; // optional because backend may assign ID
  name: string;
  description: string;
  imageUrl: string | null;
    status?: string;
  
}

// ✅ Get category list
export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get('/Category/my-categories');
  return response.data;
  
};

export const addCategory = async (formData: FormData, token: string) => {
  try {
    const response = await api.post('/Category/add-category', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        // "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error('❌ Error in addCategory:', error);
    throw error;
  }
};

// ✅ NEW: Delete category permanently
export const deleteCategory = async (categoryId: string, token: string) => {
  try {
    const response = await api.delete(`/Category/${categoryId}/permanent`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('❌ Error deleting category:', error);
    throw error;
  }
}; 

// ✅ NEW: Edit/update a category
export const editCategory = async (categoryId: string, formData: FormData, token: string) => {

  try {
    const response = await api.put(`/Category/${categoryId}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error('❌ Error editing category:', error);
    throw error;
  }
};

export const setCategoryActiveStatus = async (
  categoryId: string,
  isActive: boolean,
  token: string
) => {
  try {
    const response = await api.put(
      `/Category/set-active/${categoryId}?isActive=${isActive ? "true" : "false"}`,
      {}, // send empty object instead of null
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Error setting category status:", error);
    throw error;
  }
};
