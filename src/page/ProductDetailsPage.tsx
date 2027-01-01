import { useParams } from "react-router";
import products from "../data/products.json";
import { Button, IconButton } from "@mui/material";
import { AddRounded, RemoveRounded } from "@mui/icons-material";
import { useState } from "react";
import categories from "../data/categories.json";
import ProductGallery from "../component/product/ProductGallery";
import RelatedProductList from "../component/product/RelatedProductList";
import PlantOverviewSection from "../component/product/PlantOverviewSection";
import PlantingTipSection from "../component/product/PlantingTipSection";
import type { CartItem } from "../types/CartItem";
import type { Product } from "../types/Product";

const ProductDetailsPage = () => {
    const { id } = useParams();
    const [quantity, setQuantity] = useState<number>(1);

    const product = products.find(
        (product) => product.id === Number(id)
    ) as Product | undefined;

    if (!product) {
        return <div className="p-10">Product not found.</div>;
    }

    const handleAddToCart = () => {
        const savedCart = localStorage.getItem("cart");

        const existingCart: CartItem[] = savedCart
            ? JSON.parse(savedCart) as CartItem[]
            : [];

        const existingProduct = existingCart.find(
            (item) => item.id === product.id
        );

        let updatedCart: CartItem[];

        if (existingProduct) {
            updatedCart = existingCart.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            );
        } else {
            updatedCart = [
                ...existingCart,
                {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity,
                },
            ];
        }

        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    return (
        <div className="flex flex-col gap-6 pt-20">

            <div className="flex shadow-sm pb-10 gap-10 px-10 ">
                <ProductGallery image={product.image} name={product.name}/>
                
                <div className="flex flex-col gap-20 pt-10">
                    <div className="flex flex-col gap-10">
                        <div className="flex flex-col gap-3">
                            <p className="text-sm text-gray-500">
                                {categories
                                    .flatMap((category) => category.subcategories)
                                    .filter((subcategory) =>
                                        product.subcategoryIds.includes(subcategory.id)
                                    )
                                    .map((subcategory) => subcategory.title)
                                    .join(", ")}
                            </p>

                            <h1 className="text-3xl font-bold">
                                {product.name}
                            </h1>
                        </div>

                        <p className="text-gray-500">
                            {product.desc}
                        </p>

                        <p className="text-xl font-bold">
                            RM {Number(product.price).toFixed(2)}
                        </p>
                        
                    </div>

                    <div className="flex items-center gap-10">

                        <div className="flex items-center border border-gray-300 rounded-lg">
                            <IconButton
                                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                                disabled={quantity <= 1}
                                size="small"
                            >
                                <RemoveRounded />
                            </IconButton>

                            <span className="w-10 text-center font-semibold">
                                {quantity}
                            </span>

                            <IconButton
                                onClick={() => setQuantity((prev) => prev + 1)}
                                size="small"
                            >
                                <AddRounded />
                            </IconButton>
                        </div>

                        <Button
                            variant="contained"
                            onClick={handleAddToCart}
                            sx={{
                                backgroundColor: "black",
                                color: "white",
                                paddingX: "100px",
                                paddingY: "10px",
                                "&:hover": {
                                    backgroundColor: "#333",
                                },
                            }}
                        >
                            Add To Cart
                        </Button>

                    </div>
                    
                </div>

            </div>
            
            <div className="flex flex-col gap-15 mx-10">
                <PlantOverviewSection categoryIds={product.categoryIds}/>
                <PlantingTipSection categoryIds={product.categoryIds} />
                <RelatedProductList currentProduct={product} />
            </div>
        </div>
    );
};

export default ProductDetailsPage;