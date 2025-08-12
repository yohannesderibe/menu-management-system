import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { specificQrLink } from "../../../api/merchant/qrApi";
import { QRCodeCanvas } from "qrcode.react";
import { fetchMerchantDetail } from "../../../api/admin/getMerchant"; // ✅ adjust if needed

interface Merchant {
  id: string;
  name: string;
  logo: string;
  email: string;
}

const MerchantQRCodePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [qrUrl, setQrUrl] = useState("");
  const [merchant, setMerchant] = useState<Merchant | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fetchQRAndMerchant = async () => {
      if (!id) return;
      try {
        // Fetch QR
        const qrResponse = await specificQrLink(id);
        setQrUrl(qrResponse.qrUrl);

        // Fetch merchant info (optional but nice for display)
        const merchantData = await fetchMerchantDetail(id);
        setMerchant(merchantData);
      } catch (err) {
        console.error("❌ Failed to fetch merchant QR or data", err);
      }
    };
    fetchQRAndMerchant();
  }, [id]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `qr-${merchant?.name || "merchant"}.png`;
    link.click();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(qrUrl);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      {merchant && (
        <h2 className="text-xl font-semibold mb-2 text-center text-green-700">
          QR Code for: {merchant.name}
        </h2>
      )}
      {qrUrl ? (
        <>
          <QRCodeCanvas value={qrUrl} size={220} ref={canvasRef} />
          <p className="mt-4 text-gray-700 break-all">{qrUrl}</p>
          <div className="flex gap-4 mt-4">
            <button
              onClick={handleCopy}
              className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
            >
              Copy QR Link
            </button>
            <button
              onClick={handleDownload}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            >
              Download QR Code
            </button>
          </div>
        </>
      ) : (
        <p>Loading QR Code...</p>
      )}
    </div>
  );
};

export default MerchantQRCodePage;
