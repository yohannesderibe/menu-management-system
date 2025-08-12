import { useEffect, useState } from "react";
import { getCategories, addCategory } from "../../api/admin/categoryApi";
import CategoryForm from "./CategoryForm";
import type { Category } from "../../api/admin/categoryApi";
import { useAuth } from "../../context/AuthContext";

const CategoryList: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const { token } = useAuth();

  useEffect(() => {
    setLoading(true);
    getCategories()
      .then((data) => setCategories(data))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (formData: FormData) => {
    try {
      const newCat = await addCategory(formData, token || '');
      setCategories((prev) => [...prev, newCat]);
      setOpen(false);
    } catch (error) {
      console.error('Error adding category:', error);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Categories</h1>
        <button 
          onClick={() => setOpen(true)} 
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Category
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-white shadow rounded p-4">
              <h3 className="font-bold text-lg">{cat.name}</h3>
              <p>{cat.description}</p>
            </div>
          ))}
        </div>
      )}

      {open && (
        <CategoryForm onSubmit={handleAdd} onClose={() => setOpen(false)} />
      )}
    </div>
  );
};

export default CategoryList;
