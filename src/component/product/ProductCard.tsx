import { ArrowCircleRightRounded } from "@mui/icons-material";
import { useState } from "react";
import { useNavigate } from "react-router";

interface ProductCardProps {
  id: number;
  title: string;
  desc: string;
  price: number;
  img: string;
}

const ProductCard = ({
  id,
  title,
  desc,
  price,
  img
}: ProductCardProps) => {

  const [active, setActive] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/shop/product/${id}`)}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className={`bg-white rounded-2xl shadow-md overflow-hidden w-full cursor-pointer 
        transition-all duration-300 ease-in-out
        ${active ? "bg-gray-100 -translate-y-2 shadow-xl" : ""}
      `}
    >

      <img
        src={img}
        alt={title}
        className={`w-full h-[250px] object-cover transition-all duration-500 rounded-4xl p-3
          ${active ? "scale-105" : "scale-100"}
        `}
      />

      <div className="flex flex-col p-4">
          <h2 className={`text-lg font-bold text-black mb-2 transition-all duration-300
            ${active ? "translate-x-1" : ""}
          `}>
            {title}
          </h2>

          <p className="text-sm text-gray-500 line-clamp-3 h-[80px]">
            {desc}
          </p>

          <div className="flex items-center justify-between my-2">
              <p className={`text-lg font-bold text-black transition-all duration-300
                ${active ? "translate-x-1" : ""}
              `}>
                  RM {Number(price).toFixed(2)}
              </p>

              <ArrowCircleRightRounded
                fontSize="large"
                className={`transition-all duration-300
                  ${active
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-3"
                  }
                `}
              />
          </div>

      </div>
    </div>
  );
};

export default ProductCard;