// // src/pages/MerchantQRPage.tsx
// import React, { useEffect, useState, useRef } from "react";
// import { useParams } from "react-router-dom";
// import { generateQrLink } from "../api/merchant/qrApi";
// import { QRCodeCanvas } from "qrcode.react";

// const MerchantQRPage: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const [qrUrl, setQrUrl] = useState("");
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const fetchQR = async () => {
//       try {
//         const response = await generateQrLink(id!);
//         if (response.qrUrl) {
//           setQrUrl(response.qrUrl);
//         }
//       } catch (err) {
//         console.error("❌ Failed to fetch QR", err);
//       }
//     };
//     fetchQR();
//   }, [id]);

//   const handleDownload = () => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
//     const link = document.createElement("a");
//     link.href = pngUrl;
//     link.download = `qr-${id}.png`;
//     link.click();
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
//       {qrUrl ? (
//         <>
//           <QRCodeCanvas value={qrUrl} size={200} ref={canvasRef} />
//           <p className="mt-4 text-sm text-gray-700 break-all">{qrUrl}</p>
//           <button onClick={handleDownload} className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
//             Download QR
//           </button>
//         </>
//       ) : (
//         <p>Loading QR Code...</p>
//       )}
//     </div>
//   );
// };

// export default MerchantQRPage;
// src/pages/MerchantQRPage.tsx
import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { generateQrLink } from "../api/merchant/qrApi";
import { QRCodeCanvas } from "qrcode.react";

const MerchantQRPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [qrUrl, setQrUrl] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fetchQR = async () => {
      try {
        const response = await generateQrLink();
        if (response.qrUrl) {
          setQrUrl(response.qrUrl);
        }
      } catch (err) {
        console.error("❌ Failed to fetch QR", err);
      }
    };
    fetchQR();
  }, [id]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `qr-${id}.png`;
    link.click();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      {qrUrl ? (
        <>
          <QRCodeCanvas value={qrUrl} size={200} ref={canvasRef} />
          <p className="mt-4 text-sm text-gray-700 break-all">{qrUrl}</p>
          <button onClick={handleDownload} className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
            Download QR
          </button>
        </>
      ) : (
        <p>Loading QR Code...</p>
      )}
    </div>
  );
};

export default MerchantQRPage;
