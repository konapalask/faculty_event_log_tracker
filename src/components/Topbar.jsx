import { useState } from "react";

export default function Topbar() {
  const [image, setImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  return (
    <div className="flex justify-between items-center px-4 py-3 shadow bg-white dark:bg-gray-900">
      <h1 className="text-xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
      <div className="flex items-center gap-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
          id="profileUpload"
        />
        <label htmlFor="profileUpload" className="cursor-pointer">
          {image ? (
            <img
              src={image}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="text-sm text-gray-500 dark:text-gray-300 border px-4 py-1 rounded-full">
              Profile doesn't exist
            </div>
          )}
        </label>
      </div>
    </div>
  );
}
