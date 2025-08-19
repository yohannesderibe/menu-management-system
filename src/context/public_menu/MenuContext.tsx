// src/context/MenuContext.tsx
import React, { createContext, useState, useContext } from "react";
import axios from "axios";

const BASE_API_URL = "https://localhost:7248/"; // backend base URL

interface MenuItem {
  id: string;
  category: string;
  name: string;
  price: number;
  image: string;
  description: string;
  isSpecial: boolean;
}

interface Category {
  name: string;
  image: string;
}

interface MenuContextType {
  menu: MenuItem[];
  specials: MenuItem[];
  categories: Category[];
  loadMenuBySlug: (slug: string) => Promise<void>;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [specials, setSpecials] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const loadMenuBySlug = async (slug: string) => {
    try {
      const response = await axios.get(`${BASE_API_URL}menu/${slug}`);

      const rawItems = response.data as any[];

      // Use a map to ensure unique categories and store image per category
      const categoryMap = new Map<string, string>();

      rawItems.forEach((item) => {
        if (!categoryMap.has(item.category)) {
          categoryMap.set(item.category, item.categoryImage);
        }
      });

      // Prepare categories array from map
      const categoriesArr: Category[] = Array.from(categoryMap.entries()).map(
        ([name, image]) => ({
          name,
          image: `${BASE_API_URL}${image}`,
        })
      );
console.log("Categories loaded:", categoriesArr);
      const specialsArr: MenuItem[] = [];
      const menuArr: MenuItem[] = [];

      rawItems.forEach((item, index) => {
        const formattedItem: MenuItem = {
          id: index.toString(), // use index as ID for simplicity
          category: item.category,
          name: item.name,
          price: item.price,
          image: `${BASE_API_URL}${item.imageUrl}`,
          description: item.ingredients,
          isSpecial: item.isSpecial,
        };
console.log(`Item ${index} formatted:`, formattedItem);
        if (item.isSpecial) specialsArr.push(formattedItem);
        else menuArr.push(formattedItem);
      });

      setCategories(categoriesArr);
      setSpecials(specialsArr);
      setMenu(menuArr);
    } catch (error) {
      console.error("Failed to load menu data:", error);
      throw error;
    }
  };

  return (
    <MenuContext.Provider value={{ menu, specials, categories, loadMenuBySlug }}>
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = (): MenuContextType => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error("useMenu must be used within MenuProvider");
  }
  return context;
};
