import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

interface Merchant {
  id: string;
  name: string;
  contactPerson: string;
  phoneNumber: string;
  email: string; // Email field is required
  imageUrl: string; // Existing logo path/filename from server
  status: "Active" | "Inactive";
}

interface EditMerchantModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (updatedMerchant: FormData) => void;
  merchant: Merchant | null;
}

const EditMerchantModal: React.FC<EditMerchantModalProps> = ({
  open,
  onClose,
  onSave,
  merchant,
}) => {
  const [edited, setEdited] = useState<Merchant | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  useEffect(() => {
    if (merchant) {
      setEdited({
        ...merchant,
        email: merchant.email // Use existing email or provide default
      });
      setLogoFile(null); // Reset when new merchant loaded
    }
  }, [merchant]);

  const handleChange = (field: keyof Merchant, value: string) => {
    if (edited) {
      setEdited({ ...edited, [field]: value });
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
    }
  };

// EditMerchantModal.tsx
const handleSave = () => {
  if (!edited || !edited.id) {
    console.error("Merchant ID is missing");
    return;
  }

  const formData = new FormData();
  
  // Ensure ID is added first
  formData.append("Id", edited.id);
  formData.append("BusinessName", edited.name);
  formData.append("FullName", edited.contactPerson);
  formData.append("MobilePhone", edited.phoneNumber);
  formData.append("Email", edited.email || "merchant@example.com");
  // formData.append("Status", edited.status === "Active" ? "true" : "false");

  if (logoFile) {
    formData.append("LogoFile", logoFile);
  } else if (edited.imageUrl) {
    formData.append("Logo", edited.imageUrl);
  }

  console.log("FormData contents:");
  for (let [key, value] of formData.entries()) {
    console.log(key, value);
  }

  onSave(formData);
};


  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Merchant</DialogTitle>
      <DialogContent dividers>
        <TextField
          label="Business Name"
          fullWidth
          margin="normal"
          value={edited?.name || ""}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        <TextField
          label="Contact Person"
          fullWidth
          margin="normal"
          value={edited?.contactPerson || ""}
          onChange={(e) => handleChange("contactPerson", e.target.value)}
        />
        <TextField
          label="Phone Number"
          fullWidth
          margin="normal"
          value={edited?.phoneNumber || ""}
          onChange={(e) => handleChange("phoneNumber", e.target.value)}
        />

        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          value={edited?.email || ""}
          onChange={(e) => handleChange("email", e.target.value)}
          required
          helperText="This email will be used for merchant communications"
        />

        <div className="mt-4">
          <label className="text-sm font-medium">Change Logo</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            className="block mt-1"
              aria-label="image"
          />
        </div>

        {/* <TextField
          select
          label="Status"
          fullWidth
          margin="normal"
          value={edited?.status || ""}
          onChange={(e) => handleChange("status", e.target.value)}
        >
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </TextField> */}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" className="bg-green-500">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditMerchantModal;
