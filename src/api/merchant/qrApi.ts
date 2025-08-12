// src/api/merchant/qrApi.ts
import api from "../axios";

export interface QrResponse {
  qrCodeImageUrl?: string; // backend might return base64 or full URL
  qrCodeBase64?: string;
  image?: string;
}

export const generateQrLink = async (): Promise<any> => {
  const response = await api.post("/QrLink/generate");
  return response.data;
};


export interface QrResponse {
  qrUrl: string;
  qrCodeBase64?: string;
}

// export const specificQrLink = async (merchantId: string): Promise<QrResponse> => {
//   // const response = await api.post(`/QrLink/generate/${merchantId}`);
//       const response = await api.post(`/QrLink/generate?id=${merchantId}`);

//   return response.data;
// };

export const specificQrLink = async (merchantId: string): Promise<QrResponse> => {
  const response = await api.post(`/QrLink/generate`, { id: merchantId }); // ✅ pass ID in body
  return response.data;
};
