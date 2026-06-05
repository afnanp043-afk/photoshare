"use client";

import { useState, useRef } from "react";

interface Photo {
  id: string;
  src: string;
  name: string;
}

export default function PhotoGallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    [...files].forEach((file) => {
      const reader = new FileReader();

      reader.onload = (event) => {
        if (event.target?.result) {
          const newPhoto: Photo = {
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            src: event.target.result as string,
            name: file.name,
          };
          setPhotos((prev) => [newPhoto, ...prev]);
        }
      };

      reader.readAsDataURL(file);
    });

    // Reset input so same file can be uploaded again
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white px-4 py-4 shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <h1 className="text-2xl font-bold text-gray-800">PhotoShare</h1>
          <label className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
            Upload Photos
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>
      </header>

      {/* Gallery */}
      <main className="mx-auto max-w-7xl p-4">
        {photos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 rounded-full bg-gray-100 p-6">
              <svg
                className="h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h2 className="mb-2 text-xl font-semibold text-gray-700">
              No photos yet
            </h2>
            <p className="text-gray-500">
              Upload some photos to get started
            </p>
          </div>
        ) : (
          <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="mb-4 break-inside-avoid overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg"
              >
                <img
                  src={photo.src}
                  alt={photo.name}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
