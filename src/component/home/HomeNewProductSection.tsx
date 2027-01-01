import { useState } from "react";
import products from "../../data/products.json";

import { Box, ButtonBase } from "@mui/material";
import { styled } from "@mui/material/styles";
import ProductCard from "../product/ProductCard";

import expImg from "../../assets/home_hero.jpg"; 

const PaginationDot = styled(ButtonBase)<{ active?: boolean }>(({active })  => ({
  width: active ? 24 : 10,
  height: 10,
  borderRadius: 20,
  backgroundColor: active ? "#000000" : "#d1d5db",
  transition: "all 0.3s ease",
}));

const HomeNewProductSection = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const newProducts = products.slice(0, 4);

  const productsPerPage = 3;
  const totalPages = Math.ceil(newProducts.length / productsPerPage);

  const startIndex = currentPage * productsPerPage;
  const displayedProducts = newProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <Box className="px-8 my-5">

      <div className="flex my-10 items-center gap-50 ">
        <h1 className="text-[68px] font-bold">New Arrivals</h1>
        <p className="max-w-200 font-bold text-2xl text-justify">
          Shop our big selections of products including houseplants, outdoor plant, garden shrubs, decorative trees and high quality garden accessories
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

      <div className="flex justify-center items-center gap-3 mt-8">
        {Array.from({ length: totalPages }).map((_, index) => (
          <PaginationDot
            key={index}
            active={currentPage === index ? true : false}
            onClick={() => setCurrentPage(index)}
            aria-label={`Go to page ${index + 1}`}
          />
        ))}
      </div>

    </Box>
  );
};

export default HomeNewProductSection;
