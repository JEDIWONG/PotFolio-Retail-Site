import { useState } from "react";

interface ProductGalleryProps {
    image: string;
    name: string;
}

const ProductGallery = ({ image, name }: ProductGalleryProps) => {
    const [selectedImage, setSelectedImage] = useState<number>(0);

    const images = [image, image, image, image];

    return (
        <div className="flex flex-col gap-4 w-[60%]">
            <div className="w-full h-[500px] rounded-2xl overflow-hidden bg-gray-100">
                <img
                    src={images[selectedImage]}
                    alt={name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
                {images.map((img, index) => (
                    <div
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`h-[110px] rounded-xl overflow-hidden cursor-pointer border-2 transition-all
                            ${selectedImage === index
                                ? "border-black"
                                : "border-transparent hover:border-gray-300"
                            }
                        `}
                    >
                        <img
                            src={img}
                            alt={`${name} ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductGallery;