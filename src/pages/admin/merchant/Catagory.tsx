import  { useState } from 'react';
import StepNavigation from '../../../components/bars/StepNavigation';
import CategoriesTable from '../../../components/table/categories-table';
import { useNavigate } from 'react-router-dom';
import CategoryForm from '../../../components/AddNewCatagory/CategoryForm';
import { addCategory } from "../../../api/admin/categoryApi";
// import type { Category } from "../../../api/admin/categoryApi";

interface FormattedCategory {
  id: string;
  name: string;
  description: string;
  photo: string;
  addedOn: string;
  status: string;
}

const CategoryPage = () => {
  const [search, setSearch] = useState('');
  const currentStep = 2; // Categories
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [categories, setCategories] = useState<FormattedCategory[]>([]);

  
const token = localStorage.getItem("authToken"); // or from your AuthContext

  const handleAddWrapper = async (formData: FormData) => {
    if (!token) {
      console.error("No token found!");
      return;
    }
    console.log("📤 Sending category:", formData);
    try {
      const addedCat = await addCategory(formData, token);

      console.log("✅ Response from server:", addedCat);

      const formattedCat = {
        id: addedCat.id || Math.random().toString(),
        name: addedCat.name,
        description: addedCat.description,
        photo: addedCat.image || "https://via.placeholder.com/50",
        addedOn: new Date().toLocaleDateString(),
        status: "Active",
      };

      setCategories((prev) => [...prev, formattedCat]);
      console.log("📋 Updated list:", [...categories, formattedCat]);
      setOpen(false);
    } catch (error) {
      console.error("❌ Error adding category:", error);
    }
  };


  const handlePrev = () => {
    navigate('/onboarding/address');
  };

  const handleNext = () => {
    navigate('/menu-manager');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 space-y-6">
      {/* Step Navigation Bar */}
      <StepNavigation currentStep={currentStep} />

      {/* Top Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-2 md:space-y-0">
        <input
          type="text"
          placeholder="Search category..."
          className="border rounded-md px-4 py-2 w-full md:w-1/3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-all"
          onClick={() => setOpen(true)}
        >
          + Add Category
        </button>
      </div>

      {/* Table */}
      <CategoriesTable search={search} />

      {/* Step Buttons */}
      <div className="flex justify-between mt-6">
        <button
          className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400 text-gray-800"
          onClick={handlePrev}
        >
          ← Previous
        </button>
        <button
          className="px-4 py-2 rounded-md bg-green-600 hover:bg-green-700 text-white"
          onClick={handleNext}
        >
          Next →
        </button>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-transparent bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-xl relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
            <div className="p-6">
              <CategoryForm
                onSubmit={handleAddWrapper}
                onClose={() => setOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
