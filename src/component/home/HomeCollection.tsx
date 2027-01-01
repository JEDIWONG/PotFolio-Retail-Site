import { ArrowCircleRightRounded } from "@mui/icons-material";
import products from "../../data/products.json";
import { useState } from "react";

interface CollectionCardProps {
  title: string;
  desc: string;
  img: string;
}

const CollectionCard = ({ title, desc, img }: CollectionCardProps) => {
    const [active, setActive] = useState(false);
  
    return (
      <div
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        className="relative h-[300px] min-w-[350px] rounded-xl bg-cover bg-center overflow-hidden transition-all duration-500"
        style={{
          backgroundImage: `url(${img})`,
        }}
      >
        {/* Background Overlay */}
        <div
          className={`absolute inset-0 transition-all duration-500 ${
            active ? "bg-black/40" : "bg-black/10"
          }`}
        />
  
        
        <ArrowCircleRightRounded
            className={`
                absolute top-4 right-4 z-10 text-white 
                !text-[50px] 
                ${active?"transition-all duration-500 ease-in-out":"opacity-0"}    
            `}
        />
        
  
        {/* Content - Bottom Left */}
        <div className="absolute bottom-0 left-0 z-10 p-5 w-full text-white">

          <h2 className={`text-4xl font-bold mb-2 transition-all duration-500 ease-in-out ${active?"opacity-0":""}`}>
            {title}
          </h2>
  
          {/* Description with blur effect */}
          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden ${
              active
                ? "max-h-24 opacity-100 backdrop-blur-md bg-white/10 rounded-lg p-3"
                : "max-h-0 opacity-0"
            }`}
          >
            <h2 className="text-4xl font-bold mb-2">
                {title}
            </h2>
  
            <p className="text-sm text-gray-100">
              {desc}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const HomeCollection = () => {
    const featuredProducts = products
        .filter((product) => product.isFeatured)
        .slice(0, 4);

    return (
        <div className="px-10 py-10">
            <h1 className="text-[68px] font-bold text-center mb-10">
                Our Collections
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-3 sm:grid-cols-1 gap-6">
                {featuredProducts.map((product, index) => (
                    <div
                        key={product.id}
                        className={
                            index === 0 || index === 3
                                ? "md:col-span-2"
                                : "md:col-span-1"
                        }
                    >
                        <CollectionCard
                            title={product.name}
                            desc={product.desc}
                            img={product.image}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeCollection;