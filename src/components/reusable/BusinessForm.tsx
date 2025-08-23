import React, { useEffect,useState } from 'react';
import ImageUploader from './ImageUploader';
import Input from './Input';
 import { useNavigate } from 'react-router-dom';

export interface BusinessFormData {
  BusinessName: string;
  BrandName: string;
  TradeLicenseNumber: string;
  VatRegistrationNumber: string;
  Username: string;
  Description: string;
   LogoImageFile?: File | null;
}

const BusinessForm = () => {
   const navigate = useNavigate();
  const [formData, setFormData] = useState<BusinessFormData>({
    BusinessName: '',
    BrandName: '',
    TradeLicenseNumber: '',
    VatRegistrationNumber: '',
    Username: '',
    Description: '',
      LogoImageFile: null,
  });

  // const [logoFile, setLogoFile] = useState<File | null>(null);



    const [, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem('businessStepData');
    if (saved) {
      const parsed = JSON.parse(saved);
      setFormData((prev) => ({ ...prev, ...parsed }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('businessStepData', JSON.stringify(formData));
  }, [formData]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // const { name, value } = e.target;
    // setFormData(prev => ({ ...prev, [name]: value }));
        setFormData({ ...formData, [e.target.name]: e.target.value });

  };

  const handleLogoChange = (file: File | null) => {
    // setLogoFile(file);
        setFormData({ ...formData, LogoImageFile: file });

  };

    const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.BusinessName.trim()) newErrors.BusinessName = 'Required';
    if (!formData.BrandName.trim()) newErrors.BrandName = 'Required';
    if (!formData.TradeLicenseNumber.trim()) newErrors.TradeLicenseNumber = 'Required';
    if (!formData.VatRegistrationNumber.trim()) newErrors.VatRegistrationNumber = 'Required';
    if (!formData.Username.trim()) newErrors.Username = 'Required';
    if (!formData.LogoImageFile) newErrors.LogoImageFile = 'Logo is required';
    return newErrors;
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // if (!logoFile) {
    //   alert("Please upload a logo.");
    //   return;
    // }
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // // Store the text part in localStorage
     localStorage.setItem("merchantBusinessData", JSON.stringify(formData));

    // // Navigate to the next page and send logo file in state
     navigate('/address-and-contact', { state: { logoFile: formData.LogoImageFile } });
  };

  return (
   <form onSubmit={handleSubmit} className="space-y-6">
  {/* Gray background wrapper */}
  <div className="bg-gray-100 p-6 rounded-2xl shadow-inner space-y-4">

    {/* Title */}
    <div className="bg-white p-4 rounded-t-xl border-b border-dashed border-gray-300">
      <h2 className="text-lg font-semibold">Basic business information form</h2>
    </div>

    {/* Top section: Image + 2 inputs on white background */}
    <div className="bg-white p-6 rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Image Uploader */}
      <div className="flex items-center justify-center">
        <ImageUploader onChange={handleLogoChange} />
      </div>

      {/* Business Name & Brand Name */}
 <div className="md:col-span-2 space-y-4">  
        <Input
          label="Business Name"
          name="BusinessName"
          required
          value={formData.BusinessName}
          onChange={handleChange}
        />
        <Input
          label="Brand/Display Name"
          name="BrandName"
          required
          value={formData.BrandName}
          onChange={handleChange}
        />
      </div>
    </div>

    {/* Middle section: TLN, VAT, Merchant ID on gray */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Input
        label="Trade License Number"
        name="TradeLicenseNumber"
        required
        value={formData.TradeLicenseNumber}
        onChange={handleChange}
      />
      <Input
        label="TIN / VAT Registration Number"
        name="VatRegistrationNumber"
        required
        value={formData.VatRegistrationNumber}
        onChange={handleChange}
      />
      <Input
        label="Merchant ID"
        name="Username"
        required
        value={formData.Username}
        onChange={handleChange}
      />
    </div>

    {/* Description textarea */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Short Business Description
      </label>
      <textarea
       aria-label="Description"
        name="Description"
        rows={3}
        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        onChange={handleChange}
        value={formData.Description}
        required
      />
    </div>
  </div>

  {/* Navigation footer */}
  <div className="flex justify-between items-center mt-4">
    <button
      type="button"
      className="px-4 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300"
    >
      ← Previous
    </button>

    <div className="flex-1 mx-4 h-2 bg-gray-200 rounded-full overflow-hidden">
      <div className="w-1/2 h-full bg-green-500 transition-all"></div>
    </div>

    <button
      type="submit"
      className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700"
    >
      Next →
    </button>
  </div>
</form>

  );
};

export default BusinessForm;
