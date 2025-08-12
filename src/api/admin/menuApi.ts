import Api from "../axios";

export interface Category {
  id: string;
  name: string;
}

const menuApi = {
  // ✅ GET: /api/Category/my-categories
  fetchCategories: async (): Promise<Category[]> => {
    const response = await Api.get("/Category/my-categories");
    return response.data;
  },

  // ✅ POST: /api/Menu/add-menu
  addMenuItem: async (formData: FormData) => {
    const response = await Api.post("/Menu/add-menu", formData);
    return response.data;
  },

  // ✅ GET: /api/Menu/my-menus
  fetchMyMenus: async (pageNumber = 1, pageSize = 10) => {
    const response = await Api.get(
      `/Menu/my-menus?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    return response.data;
  },

  // ✅ GET: /api/Menu/search-my-menus
  searchMyMenus: async (search: string) => {
    const response = await Api.get(
      `/Menu/search-my-menus?search=${encodeURIComponent(search)}`
    );
    return response.data;
  },

  // ✅ PUT: /api/Menu/edit/{menuId}
  updateMenuItem: async (menuId: string, formData: FormData) => {
    const response = await Api.put(`/Menu/edit/${menuId}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // ✅ PATCH: /api/Menu/deactivate/{menuId}?isActive={true|false}
  toggleActiveStatus: async (menuId: string, isActive: boolean, token: string) => {
    const response = await Api.put(
      `/Menu/deactivate/${menuId}?isActive=${isActive}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  },

  // ✅ PUT: /api/Menu/mark-special/{menuId}?isSpecial={true|false}
  markAsSpecial: async (menuId: string, isSpecial: boolean) => {
    const response = await Api.put(
      `/Menu/mark-special/${menuId}?isSpecial=${isSpecial}`
    );
    return response.data;
  },

  // ✅ DELETE: /api/Menu/delete/{menuId}
  deleteMenuPermanently: async (menuId: string) => {
    const response = await Api.delete(`/Menu/delete/${menuId}`);
    return response.data;
  },
};

export default menuApi;
