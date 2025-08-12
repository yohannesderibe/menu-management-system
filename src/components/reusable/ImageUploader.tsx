import { useRef, useState, useEffect } from 'react';

interface ImageUploaderProps {
  onChange: (file: File | null) => void;
}

const ImageUploader = ({ onChange }: ImageUploaderProps) => {
  const fileInput = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (file: File | null) => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }

    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onChange(file);
    } else {
      onChange(null);
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div
      onClick={() => fileInput.current?.click()}
      className="w-[207px] h-[170px] bg-gray-300 border-2 border-dashed border-gray-400 rounded-md flex items-center justify-center cursor-pointer hover:border-green-500 overflow-hidden "
    >
      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInput}
        onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
        aria-label="img"
     />

      {previewUrl ? (
        <img src={previewUrl} alt="Preview" className="h-full w-full object-contain" />
      ) : (
        <p className="text-sm text-gray-500 text-center px-2 ">
          Drop logo here<br />
          <span className="font-medium text-green-600">or browse</span>
        </p>
      )}
    </div>
  );
};

export default ImageUploader;
