"use client";

import { useState } from "react";
import Image from "next/image";

type ProductGalleryProps = {
  images: string[];
  name: string;
};

export default function ProductGallery({
  images,
  name,
}: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div>
      <div className="overflow-hidden rounded-3xl bg-gray-100 p-8">
        <Image
          src={selectedImage}
          alt={name}
          width={600}
          height={700}
          className="mx-auto transition duration-500 hover:scale-105"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-5 flex gap-3">
          {images.map((image) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelectedImage(image)}
              className={`overflow-hidden rounded-2xl border-2 transition ${
                selectedImage === image
                  ? "border-black"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <Image
                src={image}
                alt={name}
                width={90}
                height={110}
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}