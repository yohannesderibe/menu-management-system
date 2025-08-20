import Api from "./axios"; // ✅ Make sure you're importing your Axios instance, not just "axios"

const BASE_IMAGE_URL = "http://localhost:5000/"; // Update this as needed

export interface MenuItem {
  category: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface MenuData {
  categories: any[];
  specials: MenuItem[];
  menu: MenuItem[];
}

const fetchMenuData = async (): Promise<MenuData> => {
  const response = await Api.get("/Menu/slug");
  const rawItems = response.data;

  const specials: MenuItem[] = [];
  const menu: MenuItem[] = [];

  rawItems.forEach((item: any) => {
    const formattedItem: MenuItem = {
      category: item.category,
      name: item.name,
      price: item.price,
      image: `${BASE_IMAGE_URL}${item.imageUrl}`,
      description: item.ingredients,
    };

    if (item.isSpecial) {
      specials.push(formattedItem);
    } else {
      menu.push(formattedItem);
    }
  });

  return {
    categories: [], // Load separately if needed
    specials,
    menu,
  };
};

export default fetchMenuData;
