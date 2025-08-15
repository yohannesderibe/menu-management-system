// import React, { useState } from "react";
// import ReusableTable from "../table";
// import { TableRow, TableCell } from "@mui/material";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import DropdownMenu from "../../reusable/AdminDropdownMenu";
// import { setMerchantStatus } from "../../../api/admin/EnableDisable";
// import MerchantDetailModal from "../../../modals/MerchantDetailModal";
// import EditMerchantModal from "../../reusable/EditMerchantModal";
// import { updateMerchant } from "../../../api/admin/updateMerchant";
// import { fetchMerchants } from "../../../api/admin/MerchantTable";
// import { useNavigate } from "react-router-dom";
// import Pagination from "../../users/Pagination";

// // Type definitions
// // export type Merchant = {
// //   id: string;
// //   name: string;
// //   contactPerson: string; 
// //   phoneNumber: string;
// //   addedOn: string;
// //   status: "Active" | "Inactive";
// //   imageUrl: string;
// //   email: string;
// // };

// // export type MerchantsData = {
// //   items: Merchant[];
// //   totalCount: number;
// // };

// // export interface MerchantTableProps {
// //   merchants: MerchantsData;
// //   setMerchants: React.Dispatch<React.SetStateAction<MerchantsData>>;
// //   currentPage: number;
// //   setCurrentPage: (page: number) => void;
// //   pageSize?: number;
// //   setPageSize?: (size: number) => void;
// // }


// const BASE_URL = "https://localhost:7248/";

// const MerchantTable = ({
//   merchants,
//   setMerchants,
//   currentPage,
//   setCurrentPage,
//   pageSize = 10,
//   setPageSize = () => {}
// }) => {
//   const [editOpen, setEditOpen] = useState<boolean>(false);
//   const [editingMerchant, setEditingMerchant] = useState<Merchant | null>(null);
//   const navigate = useNavigate();
//   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
//   const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);
//   const [viewDetailOpen, setViewDetailOpen] = useState<boolean>(false);
//   const [detailId, setDetailId] = useState<string | null>(null);
//   const [selectedMerchants, setSelectedMerchants] = useState<string[]>([]);

//   const tableData: Merchant[] = Array.isArray(merchants.items) ? merchants.items : [];

//   const handleSelectMerchant = (id: string) => {
//     setSelectedMerchants((prev) => 
//       prev.includes(id) ? prev.filter((merchantId) => merchantId !== id) : [...prev, id]
//     );
//   };

//   const handleBulkStatusUpdate = async (isActive: boolean) => {
//     try {
//       // Call the API for each merchant individually since the API expects single merchant
//       for (const merchantId of selectedMerchants) {
//         await setMerchantStatus(merchantId, isActive);
//       }
//       const fresh = await fetchMerchants(currentPage, 10);
//       setMerchants(fresh);
//       setSelectedMerchants([]);
//       alert(`✅ Merchants updated to ${isActive ? "Active" : "Inactive"} successfully!`);
//     } catch (err) {
//       console.error("Bulk update error:", err);
//       alert("Failed to update merchants");
//     }
//   };

//   const handleEdit = (merchant: Merchant) => {
//     setEditingMerchant(merchant);
//     setEditOpen(true);
//   };

//   const handleSaveEdit = async (formData: FormData) => {
//     try {
//       await updateMerchant(formData);
//       const fresh = await fetchMerchants(currentPage, 10);
//       setMerchants(fresh);
//       setEditOpen(false);
//       alert("✅ Merchant updated successfully!");
//     } catch (err) {
//       console.error("Update error:", err);
//       alert("Failed to update merchant");
//     }
//   };

//   const handleViewDetail = (merchant: Merchant) => {
//     if (!merchant?.id) return;
//     setDetailId(merchant.id);
//     setViewDetailOpen(true);
//   };

//   const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, merchant: Merchant) => {
//     setAnchorEl(event.currentTarget);
//     setSelectedMerchant(merchant);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setSelectedMerchant(null);
//   };

//   const handleToggleStatus = async (merchant: Merchant) => {
//     try {
//       const newStatus = merchant.status === "Active" ? false : true;
//       await setMerchantStatus(merchant.id, newStatus);

//       setMerchants((prev) => ({
//         ...prev,
//         items: prev.items.map((m) =>
//           m.id === merchant.id ? { ...m, status: newStatus ? "Active" : "Inactive" } : m
//         )
//       }));
//     } catch (error) {
//       console.error("❌ Error updating status:", error);
//       alert("Failed to update merchant status");
//     } finally {
//       handleClose();
//     }
//   };

//   return (
//     <div>
//       <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', gap: '1rem' }}>
//         {selectedMerchants.length >= 2 && (
//           <>
//             {selectedMerchants.every(id => {
//               const merchant = merchants.items.find(m => m.id === id);
//               return merchant?.status === 'Inactive';
//             }) && (
//               <button 
//                 onClick={() => handleBulkStatusUpdate(true)}
//                 style={{
//                   backgroundColor: '#10b981',
//                   color: 'white',
//                   padding: '8px 16px',
//                   borderRadius: '6px',
//                   border: 'none',
//                   cursor: 'pointer',
//                   fontSize: '14px',
//                   fontWeight: '500',
//                   transition: 'all 0.2s'
//                 }}
//                 onMouseOver={(e) => e.target.style.backgroundColor = '#059669'}
//                 onMouseOut={(e) => e.target.style.backgroundColor = '#10b981'}
//               >
//                 Activate Selected ({selectedMerchants.length})
//               </button>
//             )}
            
//             {selectedMerchants.every(id => {
//               const merchant = merchants.items.find(m => m.id === id);
//               return merchant?.status === 'Active';
//             }) && (
//               <button 
//                 onClick={() => handleBulkStatusUpdate(false)}
//                 style={{
//                   backgroundColor: '#ef4444',
//                   color: 'white',
//                   padding: '8px 16px',
//                   borderRadius: '6px',
//                   border: 'none',
//                   cursor: 'pointer',
//                   fontSize: '14px',
//                   fontWeight: '500',
//                   transition: 'all 0.2s'
//                 }}
//                 onMouseOver={(e) => e.target.style.backgroundColor = '#dc2626'}
//                 onMouseOut={(e) => e.target.style.backgroundColor = '#ef4444'}
//               >
//                 Deactivate Selected ({selectedMerchants.length})
//               </button>
//             )}
//           </>
//         )}
//       </div>
//       <ReusableTable
//         columns={[
//           { label: "Select", key: "select" },
//           { label: "#", key: "id" },
//           { label: "Logo", key: "logo" },
//           { label: "Merchants Name", key: "name" },
//           { label: "Contact Person", key: "contactPerson" },
//           { label: "Contact Information", key: "phoneNumber" },
//           { label: "Added on", key: "addedOn" },
//           { label: "Status", key: "status" },
//           { label: "Actions", key: "actions" }
//         ]}
//         data={tableData}
//         renderRow={(merchant: Merchant, index: number) => (
//           <TableRow key={merchant.id}>
//             <TableCell>
//               <input 
//               aria-label="select"
//                 type="checkbox" 
//                 checked={selectedMerchants.includes(merchant.id)} 
//                 onChange={() => handleSelectMerchant(merchant.id)} 
//               />
//             </TableCell>
//             <TableCell>{(currentPage - 1) * pageSize + index + 1}</TableCell>
//             <TableCell>
//               <img 
//                 src={merchant.imageUrl && merchant.imageUrl !== 'N/A' 
//                   ? `${BASE_URL}${merchant.imageUrl}` 
//                   : 'https://via.placeholder.com/50x50?text=No+Image'} 
//                 alt={merchant.name} 
//                 className="w-8 h-8 rounded-full object-cover"
//               />
//             </TableCell>
//             <TableCell>{merchant.name}</TableCell>
//             <TableCell>{merchant.contactPerson}</TableCell>
//             <TableCell>
//               {merchant.phoneNumber && merchant.phoneNumber !== 'N/A' ? (
//                 <div className="flex items-center">
//                   <span>{merchant.phoneNumber}</span>
//                 </div>
//               ) : 'N/A'}
//             </TableCell>
//             <TableCell>{merchant.addedOn}</TableCell>
//             <TableCell>
//               <span
//                 className={`text-xs px-2 py-1 rounded-full ${
//                   merchant.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
//                 }`}
//               >
//                 {merchant.status}
//               </span>
//             </TableCell>
//             <TableCell>
//               <button aria-label="open" onClick={(e) => handleMenuOpen(e, merchant)}>
//                 <MoreVertIcon />
//               </button>

//               {selectedMerchant?.id === merchant.id && (
//                 <DropdownMenu
//                   anchorEl={anchorEl}
//                   onClose={handleClose}
//                   onView={() => handleViewDetail(merchant)}
//                   onQRManage={(id) => navigate(`/merchant-qr/${id}`)}
//                   onEdit={() => handleEdit(selectedMerchant)}
//                   onCategory={() => console.log("Categories:", selectedMerchant)}
//                   onMenuManage={() => console.log("Managing Menu:", selectedMerchant)}
//                   onDisable={() => handleToggleStatus(selectedMerchant)}
//                   status={selectedMerchant?.status === "Active" ? "Active" : "Inactive"}
//                   merchantId={selectedMerchant?.id ? parseInt(selectedMerchant.id) : 0}
//                 />
//               )}
//             </TableCell>
//           </TableRow>
//         )}
//       />

//       {/* Pagination */}
//       <Pagination
//         page={currentPage}
//         pageSize={pageSize}
//         total={merchants.totalCount || tableData.length}
//         onPageChange={setCurrentPage}
//         onPageSizeChange={setPageSize}
//       />

//       {/* Modals */}
//       {viewDetailOpen && detailId && (
//         <MerchantDetailModal open={viewDetailOpen} onClose={() => setViewDetailOpen(false)} merchantId={detailId} />
//       )}

//       {editOpen && editingMerchant && (
//         <EditMerchantModal open={editOpen} onClose={() => setEditOpen(false)} merchant={editingMerchant} onSave={handleSaveEdit} />
//       )}
//     </div>
//   );
// };

// export default MerchantTable;
import React, { useState } from "react";
import ReusableTable from "../table";
import { TableRow, TableCell } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DropdownMenu from "../../reusable/AdminDropdownMenu";
import { setMerchantStatus } from "../../../api/admin/EnableDisable";
import MerchantDetailModal from "../../../modals/MerchantDetailModal";
import EditMerchantModal from "../../reusable/EditMerchantModal";
import { updateMerchant } from "../../../api/admin/updateMerchant";
import { fetchMerchants } from "../../../api/admin/MerchantTable";
import { useNavigate } from "react-router-dom";
import Pagination from "../../users/Pagination";

import styles from "./MerchantTable.module.css";


// Type definitions
// export type Merchant = {
//   id: string;
//   name: string;
//   contactPerson: string; 
//   phoneNumber: string;
//   addedOn: string;
//   status: "Active" | "Inactive";
//   imageUrl: string;
//   email: string;
// };

// export type MerchantsData = {
//   items: Merchant[];
//   totalCount: number;
// };

// export interface MerchantTableProps {
//   merchants: MerchantsData;
//   setMerchants: React.Dispatch<React.SetStateAction<MerchantsData>>;
//   currentPage: number;
//   setCurrentPage: (page: number) => void;
//   pageSize?: number;
//   setPageSize?: (size: number) => void;
// }


const BASE_URL = "https://localhost:7248/";

const MerchantTable = ({
  merchants,
  setMerchants,
  currentPage,
  setCurrentPage,
  pageSize = 10,
  setPageSize = (size) => {}
}) => {
  const [editOpen, setEditOpen] = useState<boolean>(false);
  const [editingMerchant, setEditingMerchant] = useState<Merchant | null>(null);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);
  const [viewDetailOpen, setViewDetailOpen] = useState<boolean>(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [selectedMerchants, setSelectedMerchants] = useState<string>([]);

  const tableData = Array.isArray(merchants.items) ? merchants.items : [];

  const handleSelectMerchant = (id) => {
    setSelectedMerchants((prev) => 
      prev.includes(id) ? prev.filter((merchantId) => merchantId !== id) : [...prev, id]
    );
  };

  const handleBulkStatusUpdate = async (isActive) => {
    try {
      // Call the API for each merchant individually since the API expects single merchant
      for (const merchantId of selectedMerchants) {
        await setMerchantStatus(merchantId, isActive);
      }
      const fresh = await fetchMerchants(currentPage, 10);
      setMerchants(fresh);
      setSelectedMerchants([]);
      alert(`✅ Merchants updated to ${isActive ? "Active" : "Inactive"} successfully!`);
    } catch (err) {
      console.error("Bulk update error:", err);
      alert("Failed to update merchants");
    }
  };

  const handleEdit = (merchant) => {
    setEditingMerchant(merchant);
    setEditOpen(true);
  };

  const handleSaveEdit = async (formData) => {
    try {
      await updateMerchant(formData);
      const fresh = await fetchMerchants(currentPage, 10);
      setMerchants(fresh);
      setEditOpen(false);
      alert("✅ Merchant updated successfully!");
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update merchant");
    }
  };

  const handleViewDetail = (Merchant) => {
    if (!merchant?.id) return;
    setDetailId(merchant.id);
    setViewDetailOpen(true);
  };

  const handleMenuOpen = (event, merchant) => {
    setAnchorEl(event.currentTarget);
    setSelectedMerchant(merchant);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedMerchant(null);
  };

  const handleToggleStatus = async (merchant) => {
    try {
      const newStatus = merchant.status === "Active" ? false : true;
      await setMerchantStatus(merchant.id, newStatus);

      setMerchants((prev) => ({
        ...prev,
        items: prev.items.map((m) =>
          m.id === merchant.id ? { ...m, status: newStatus ? "Active" : "Inactive" } : m
        )
      }));
    } catch (error) {
      console.error("❌ Error updating status:", error);
      alert("Failed to update merchant status");
    } finally {
      handleClose();
    }
  };

  return (
    <div>
      <div className={styles['bulk-actions-container']}>
  {selectedMerchants.length >= 2 && (
    <>
      {selectedMerchants.every(id => {
        const merchant = merchants.items.find(m => m.id === id);
        return merchant?.status === 'Inactive';
      }) && (
        <button 
          onClick={() => handleBulkStatusUpdate(true)}
          className={styles['activate-button']}
        >
          Activate Selected ({selectedMerchants.length})
        </button>
      )}

      {selectedMerchants.every(id => {
        const merchant = merchants.items.find(m => m.id === id);
        return merchant?.status === 'Active';
      }) && (
        <button 
          onClick={() => handleBulkStatusUpdate(false)}
          className={styles['deactivate-button']}
        >
          Deactivate Selected ({selectedMerchants.length})
        </button>
      )}
    </>
  )}
</div>

      <ReusableTable
        columns={[
          { label: "Select", key: "select" },
          { label: "#", key: "id" },
          { label: "Logo", key: "logo" },
          { label: "Merchants Name", key: "name" },
          { label: "Contact Person", key: "contactPerson" },
          { label: "Contact Information", key: "phoneNumber" },
          { label: "Added on", key: "addedOn" },
          { label: "Status", key: "status" },
          { label: "Actions", key: "actions" }
        ]}
        data={tableData}
        renderRow={(merchant, index) => (
          <TableRow key={merchant.id}>
            <TableCell>
              <input 
              aria-label="select"
                type="checkbox" 
                checked={selectedMerchants.includes(merchant.id)} 
                onChange={() => handleSelectMerchant(merchant.id)} 
              />
            </TableCell>
            <TableCell>{(currentPage - 1) * pageSize + index + 1}</TableCell>
            <TableCell>
              <img 
                src={merchant.imageUrl && merchant.imageUrl !== 'N/A' 
                  ? `${BASE_URL}${merchant.imageUrl}` 
                  : 'https://via.placeholder.com/50x50?text=No+Image'} 
                alt={merchant.name} 
                className="w-8 h-8 rounded-full object-cover"
              />
            </TableCell>
            <TableCell>{merchant.name}</TableCell>
            <TableCell>{merchant.contactPerson}</TableCell>
            <TableCell>
              {merchant.phoneNumber && merchant.phoneNumber !== 'N/A' ? (
                <div className="flex items-center">
                  <span>{merchant.phoneNumber}</span>
                </div>
              ) : 'N/A'}
            </TableCell>
            <TableCell>{merchant.addedOn}</TableCell>
            <TableCell>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  merchant.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                }`}
              >
                {merchant.status}
              </span>
            </TableCell>
            <TableCell>
              <button aria-label="open" onClick={(e) => handleMenuOpen(e, merchant)}>
                <MoreVertIcon />
              </button>

              {selectedMerchant?.id === merchant.id && (
                <DropdownMenu
                  anchorEl={anchorEl}
                  onClose={handleClose}
                  onView={() => handleViewDetail(merchant)}
                  onQRManage={(id) => navigate(`/merchant-qr/${id}`)}
                  onEdit={() => handleEdit(selectedMerchant)}
                  onCategory={() => console.log("Categories:", selectedMerchant)}
                  onMenuManage={() => console.log("Managing Menu:", selectedMerchant)}
                  onDisable={() => handleToggleStatus(selectedMerchant)}
                  status={selectedMerchant?.status === "Active" ? "Active" : "Inactive"}
                  merchantId={selectedMerchant?.id ? parseInt(selectedMerchant.id) : 0}
                />
              )}
            </TableCell>
          </TableRow>
        )}
      />

      {/* Pagination */}
      <Pagination
        page={currentPage}
        pageSize={pageSize}
        total={merchants.totalCount || tableData.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
      />

      {/* Modals */}
      {viewDetailOpen && detailId && (
        <MerchantDetailModal open={viewDetailOpen} onClose={() => setViewDetailOpen(false)} merchantId={detailId} />
      )}

      {editOpen && editingMerchant && (
        <EditMerchantModal open={editOpen} onClose={() => setEditOpen(false)} merchant={editingMerchant} onSave={handleSaveEdit} />
      )}
    </div>
  );
};

export default MerchantTable;
