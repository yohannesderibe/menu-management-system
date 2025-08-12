
import api from "../axios";
export const updateMerchant = async (formData: FormData) => {
  // Extract ID in a case-insensitive way
  const id = formData.get("Id") || formData.get("id");
  
  if (!id) {
    console.error("Missing ID in FormData:");
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }
    throw new Error("Merchant ID is required");
  }

  try {
    const response = await api.put(`/Admin/update-merchant/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error : unknown) {
    if (error instanceof Error) {
      // Generic JS Error object
      console.error("API Error:", error.message);
    } else if (
      typeof error === "object" &&
      error !== null &&
      "response" in error &&
      typeof (error as any).response?.data !== "undefined"
    ) {
      // Likely an Axios error
      console.error("API Error:", (error as any).response.data);
    } else {
      console.error("Unknown error:", error);
    }
    throw error;
  }
};