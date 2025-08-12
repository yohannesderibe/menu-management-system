import React, { useEffect, useState } from "react";
import ReusableTable from "../../components/table/table";
import MenuTableRow from "../../components/Addmenu/MenuTableRow";
import MenuSearchBar from "../../components/Addmenu/MenuSearchBar";
import MenuFilter from "../../components/Addmenu/MenuFilter";
import { useNavigate } from "react-router-dom";
import MenuItemModal from "../../components/Addmenu/ItemModal";
import Top from "../../components/bars/merchant/Navbar";
import menuApi from "../../api/admin/menuApi";
import EditMenuModal from "../../components/reusable/EditMenuModal"




interface MenuItem {
  id: string;
  photo: string;
  name: string;
  ingredients: string;
  category: string;
  categoryId?: string; // Add this for EditMenuModal compatibility
  price: number;
  status: "Available" | "Unavailable";
  isSpecial?: boolean;
}

const ITEMS_PER_PAGE = 5;

const MenuManager = () => {
  const currentStep = 3;
  const navigate = useNavigate();

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [anchorEls, setAnchorEls] = useState<(HTMLElement | null)[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);





  // ✅ Open/Close Menu Actions
  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>, index: number) => {
    const newAnchors = [...anchorEls];
    newAnchors[index] = e.currentTarget;
    setAnchorEls(newAnchors);
  };

  const handleMenuClose = (index: number) => {
    const newAnchors = [...anchorEls];
    newAnchors[index] = null;
    setAnchorEls(newAnchors);
  };

  // ✅ Fetch Menu Data
  const fetchMenus = async () => {
    try {
      const data = await menuApi.fetchMyMenus();
      setMenuItems(data.items || data);
    } catch (error) {
      console.error("❌ Failed to fetch menus:", error);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  // ✅ Add New Menu Item
  // const handleAddItem = async (newItem: FormData) => {
  //   try {
  //     await menuApi.addMenuItem(newItem);
  //     await fetchMenus();
  //     setOpen(false);
  //   } catch (error) {
  //     console.error("❌ Error while adding menu item:", error);
  //   }
  // };

  // ✅ Toggle Status
  const handleToggleStatus = async (item: MenuItem) => {
    try {
      const isActive = item.status !== "Available"; // Toggle between true/false
      const token = localStorage.getItem("token") || "";
      await menuApi.toggleActiveStatus(item.id, isActive, token);
      await fetchMenus();
    } catch (error) {
      console.error("❌ Failed to toggle status:", error);
    }
  };

  // ✅ Toggle Special
  const handleToggleSpecial = async (item: MenuItem) => {
    try {
      await menuApi.markAsSpecial(item.id, !item.isSpecial);
      await fetchMenus();
    } catch (error) {
      console.error("❌ Failed to toggle special:", error);
    }
  };

  // ✅ Delete Menu
  // const handleDelete = async (item: MenuItem) => {
  //   try {
  //     await menuApi.deleteMenuPermanently(item.id);
  //     await fetchMenus();
  //   } catch (error) {
  //     console.error("❌ Failed to delete menu:", error);
  //   }
  // };

  // ✅ Filtering and Pagination
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus ? item.status === filterStatus : true;
    return matchesSearch && matchesStatus;
  });

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);

  // ✅ Pagination Handlers
  const handleNextTablePage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePreviousTablePage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextStep = () => {
    navigate("/qrcode");
  };
const handleEdit = (item: MenuItem) => {
  setSelectedItem(item);
  setOpen(true);
};




  // ✅ Table Columns
  const columns = [
    { label: "#", key: "id" },
    { label: "Photo", key: "photo" },
    { label: "Item Name", key: "name" },
    { label: "Ingredients", key: "ingredients" },
    { label: "Category", key: "category" },
    { label: "Price", key: "price" },
    { label: "Status", key: "status" },
    { label: "Actions", key: "actions" },
  ];

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      {/* ✅ Top Step Navigation */}
      <Top currentStep={currentStep} />

      {/* ✅ Search, Filter, Add Item */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
        <MenuSearchBar searchTerm={searchTerm} onChange={setSearchTerm} />
        <MenuFilter filterStatus={filterStatus} onChange={setFilterStatus} />
        <button
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-all"
          onClick={() => {   
            setOpen(true);
    setSelectedItem(null); // clear edit state
          }}
        >
          + Add Menu Item
        </button>
      </div>

      {/* ✅ Table */}
      <ReusableTable
        columns={columns}
        data={currentItems}
        renderRow={(item, index) => (
          <MenuTableRow
            key={item.id}
            item={item}
            index={index}
            anchorEl={anchorEls[index] || null}
            onMenuOpen={(e, i) => handleMenuOpen(e, i)}
            onMenuClose={handleMenuClose}
            onEdit={() => handleEdit(item)}
            onToggleSpecial={() => handleToggleSpecial(item)}
            onStatusToggle={( isActive) =>
              handleToggleStatus({ ...item, status: isActive ? "Available" : "Unavailable" })
            }
            onDeleteSuccess={() => fetchMenus()}
            onView={() => {}}
            onQRManage={() => {}}
            onCategory={() => {}}
            onMenuManage={() => {}}
            onDisable={() => {}}
          />
        )}
      />

      {/* ✅ Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={handlePreviousTablePage}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-sm">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={handleNextTablePage}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* ✅ Footer Navigation */}
      <div className="flex justify-end mt-6">
        <button
          onClick={handleNextStep}
          className="px-6 py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700"
        >
          Next →
        </button>
      </div>

      {/* ✅ Add Menu Modal */}
    {/* // Replace this inside your JSX where modals are rendered */}
{open && selectedItem && (
  // Edit Modal
  <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg shadow-xl w-full max-w-xl relative">
      <button
        className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl"
        onClick={() => {
          setOpen(false);
          setSelectedItem(null);
        }}
      >
        ✕
      </button>
      <div className="p-6">
        <EditMenuModal
          item={{
            id: selectedItem.id,
            name: selectedItem.name,
            ingredients: selectedItem.ingredients,
            price: selectedItem.price,
            categoryId: selectedItem.categoryId || "",
            photo: selectedItem.photo
          }}
          onClose={() => {
            setOpen(false);
            setSelectedItem(null);
          }}
          onSubmit={fetchMenus}
        />
      </div>
    </div>
  </div>
)}

{open && !selectedItem && (
  // Add Modal
  <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg shadow-xl w-full max-w-xl relative">
      <button
        className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl"
        onClick={() => setOpen(false)}
      >
        ✕
      </button>
      <div className="p-6">
        <MenuItemModal
          onSubmit={() => {
            // The modal handles its own submission, we just need to refresh
            fetchMenus();
          }}
          onClose={() => setOpen(false)}
        />
   

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuManager;
