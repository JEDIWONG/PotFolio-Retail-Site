import products from "../../data/products.json";
import type { Product } from "../../types/Product";
import ProductCard from "./ProductCard";

interface RelatedProductListProps {
    currentProduct: Product;
}

const RelatedProductList = ({
    currentProduct
}: RelatedProductListProps) => {

    const relatedProducts = products.filter((product) =>
        product.id !== currentProduct.id &&
        product.categoryIds.some((categoryId) =>
            currentProduct.categoryIds.includes(categoryId)
        )
    );

    if (relatedProducts.length === 0) return null;

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-bold">
                Related Products
            </h1>

            <div className="flex gap-6 overflow-x-auto pb-4">
                {relatedProducts.map((product) => (
                    <div
                        key={product.id}
                        className="min-w-[280px] max-w-[280px] shrink-0"
                    >
                        <ProductCard
                            id={product.id}
                            title={product.name}
                            desc={product.desc}
                            price={product.price}
                            img={product.image}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RelatedProductList;