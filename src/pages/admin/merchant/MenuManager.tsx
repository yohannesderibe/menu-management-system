import React, { useEffect, useState } from "react";
import menuApi from "../../../api/admin/menuApi";
import ReusableTable from "../../../components/table/table";
import MenuTableRow from "../../../components/Addmenu/MenuTableRow";
import MenuSearchBar from "../../../components/Addmenu/MenuSearchBar";
import MenuFilter from "../../../components/Addmenu/MenuFilter";
import StepNavigation from "../../../components/bars/StepNavigation";
import { useNavigate } from "react-router-dom";
import MenuItemModal from "../../../components/Addmenu/ItemModal";
import EditModal from "../../../components/reusable/EditModal";
import DeleteModal from "../../../components/reusable/DeleteModal";

interface MenuItem {
  id: number;
  photo: string;
  name: string;
  ingredients: string;
  category: string;
  price: number;
  status: "Available" | "Unavailable";
  special?: boolean;
}

const ITEMS_PER_PAGE = 5;

const MenuManager = () => {
  const currentStep = 3;
  const navigate = useNavigate();
  const [openEdit, setOpenEdit] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteItem, setDeleteItem] = useState<MenuItem | null>(null);

  const handleEdit = (item: MenuItem) => {
    setEditItem(item);
    setOpenEdit(true);
  };

  const handleDisable = (item: MenuItem) => {
    setDeleteItem(item);
    setOpenDelete(true);
  };

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [anchorEls, setAnchorEls] = useState<(null | HTMLElement)[]>([]);

  // Fetch menu data
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await menuApi.fetchMyMenus(1, 100);
        const data = response.items || response;
        if (!Array.isArray(data)) {
          throw new Error("❌ fetchMyMenus() did not return an array");
        }
        setMenuItems(data);
      } catch (error) {
        console.error("Failed to load menu items:", error);
        setMenuItems([]);
      }
    };
    loadData();
  }, []);

  // Handle opening menu for specific row
  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>, index: number) => {
    const newEls = [...anchorEls];
    newEls[index] = e.currentTarget;
    setAnchorEls(newEls);
  };

  // Handle closing menu for specific row
  const handleMenuClose = (index: number) => {
    const newEls = [...anchorEls];
    newEls[index] = null;
    setAnchorEls(newEls);
  };

  // Table columns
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

  // Filtering and pagination
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus ? item.status === filterStatus : true;
    return matchesSearch && matchesStatus;
  });

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filteredItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);

  // Pagination Handlers
  const handleNextTablePage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePreviousTablePage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextStep = () => {
    navigate("/qrcode");
  };

  // Add new menu item
  const handleAddItem = (newItem: Omit<MenuItem, 'id'>) => {
    const newId = menuItems.length ? menuItems[menuItems.length - 1].id + 1 : 1;
    const itemWithId: MenuItem = { ...newItem, id: newId };
    setMenuItems((prev) => [...prev, itemWithId]);
    setOpen(false);
  };

  // Update menu item
  const handleUpdateItem = (updatedItem: MenuItem) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
    setOpenEdit(false);
    setEditItem(null);
  };

  // Delete menu item
  const handleDeleteItem = () => {
    if (deleteItem) {
      setMenuItems((prev) => prev.filter((item) => item.id !== deleteItem.id));
      setOpenDelete(false);
      setDeleteItem(null);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <StepNavigation currentStep={currentStep} />

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
        <MenuSearchBar searchTerm={searchTerm} onChange={setSearchTerm} />
        <MenuFilter filterStatus={filterStatus} onChange={setFilterStatus} />
        <button
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-all"
          onClick={() => setOpen(true)}
        >
          + Add Menu Item
        </button>
      </div>

      <ReusableTable
        columns={columns}
        data={currentItems}
        renderRow={(item, index) => (
          <MenuTableRow
            key={item.id}
            item={item}
            index={index}
            anchorEl={anchorEls[index]}
            onMenuOpen={handleMenuOpen}
            onMenuClose={handleMenuClose}
            onView={() => console.log("Viewing", item)}
            onQRManage={() => console.log("Managing QR", item)}
            onEdit={() => handleEdit(item)}
            onCategory={() => console.log("Managing category", item)}
            onMenuManage={() => console.log("Managing full menu", item)}
            onDisable={() => handleDisable(item)}
            onStatusToggle={() => console.log("Status toggle", item)}
            onToggleSpecial={() => console.log("Toggle special", item)}
          />
        )}
      />

      {/* Pagination */}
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

      {/* Footer Step Button */}
      <div className="flex justify-end mt-6">
        <button
          onClick={handleNextStep}
          className="px-6 py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700"
        >
          Next →
        </button>
      </div>

      {/* Add Modal */}
      {open && (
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
                  handleAddItem({
                    name: "New Item",
                    ingredients: "Ingredients",
                    category: "General",
                    price: 0,
                    status: "Available",
                    photo: ""
                  });
                }}
                onClose={() => setOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      <EditModal
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        onSave={(updated: any) => {
          handleUpdateItem(updated);
        }}
        item={editItem}
      />

      {/* Delete Modal */}
      <DeleteModal
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        onConfirm={handleDeleteItem}
      />
    </div>
  );
};

export default MenuManager;
