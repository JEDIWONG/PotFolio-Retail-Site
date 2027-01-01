import { useState } from "react";
import { Pagination } from "@mui/material";

import products from "../../data/products.json";
import ProductCard from "../product/ProductCard";

const ProductList = () => {
    const [page, setPage] = useState(1);

    const productsPerPage = 12;
    const totalPages = Math.ceil(products.length / productsPerPage);

    const startIndex = (page - 1) * productsPerPage;

    const displayedProducts = products.slice(
        startIndex,
        startIndex + productsPerPage
    );

    return (
        <div className="flex flex-col gap-10 w-full mt-10">

            <p>Showing {displayedProducts.length} results of {products.length}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {displayedProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        id = {product.id}
                        title={product.name}
                        desc={product.desc}
                        price={product.price}
                        img={product.image}
                    />
                ))}
            </div>

            <div className="flex justify-center">
                <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(_event, value) => setPage(value)}
                    shape="rounded"
                    color="standard"
                    sx={{
                        "& .Mui-selected": {
                            backgroundColor: "black !important",
                            color: "white",
                        },
                    }}
                />
            </div>

        </div>
    );
};

export default ProductList;