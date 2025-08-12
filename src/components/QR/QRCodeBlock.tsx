import React, { useEffect, useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { generateQrLink } from "../../api/merchant/qrApi";

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DownloadIcon from "@mui/icons-material/Download";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import Button from "@mui/material/Button";

const QRCodeBlock: React.FC = () => {
  const [qrUrl, setQrUrl] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const fetchQRCode = async () => {
    try {
      const response = await generateQrLink();
      if (response.qrUrl) {
        setQrUrl(response.qrUrl);
      }
    } catch (error) {
      console.error("Failed to generate QR Code", error);
    }
  };

  useEffect(() => {
    fetchQRCode();
  }, []);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = "merchant-qr-code.png";
    link.click();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(qrUrl);
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-md flex flex-col md:flex-row gap-6 max-w-5xl ml-6">
      {qrUrl ? (
        <>
          {/* QR Code Section */}
          <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-100 p-6 rounded-lg">
            <QRCodeCanvas value={qrUrl} size={220} ref={canvasRef} />
          </div>

          {/* Content Section */}
          <div className="w-full md:w-1/2 bg-white p-4 rounded-lg flex flex-col justify-center">
            <h2 className="text-green-600 font-semibold text-lg mb-2">Foodzone Menu</h2>
            <p className="text-gray-500 text-sm mb-4">
              Ensure that you test the QR code before finalizing the print for the client.
              Also, make sure the downloaded file is named after the merchant.
            </p>

            {/* Link box */}
            <div className="flex items-center bg-gray-100 border border-gray-200 rounded px-3 py-2 mb-4">
              <span className="text-sm text-gray-700 truncate flex-1">{qrUrl}</span>
              <button
                onClick={handleCopy}
                className="ml-2 text-gray-500 hover:text-gray-700"
                title="Copy"
              >
                <ContentCopyIcon fontSize="small" />
              </button>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={fetchQRCode}
                variant="outlined"
                startIcon={<AutorenewIcon />}
                sx={{ textTransform: "none", borderColor: '#d1d5db', color: '#374151' }}
              >
                Regenerate
              </Button>
              <Button
                onClick={handleDownload}
                variant="contained"
                startIcon={<DownloadIcon />}
                sx={{ textTransform: "none", backgroundColor: "#22c55e", "&:hover": { backgroundColor: "#16a34a" } }}
              >
                Download QR Code
              </Button>
            </div>
          </div>
        </>
      ) : (
        <p>🔄 Loading QR Code...</p>
      )}
    </div>
  );
};

export default QRCodeBlock;
