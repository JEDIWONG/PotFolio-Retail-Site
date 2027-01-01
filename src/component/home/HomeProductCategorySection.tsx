import { useState } from "react";
import categories from "../../data/categories.json";
import { ArrowCircleRightRounded} from "@mui/icons-material";

interface Subcategory {
  id: number;
  title: string;
  desc: string;
  image: string;
}

interface Category {
  id: number;
  name: string;
  subcategories: Subcategory[];
}

interface CategoryBarProps {
  categories: Category[];
  selected: number;
  onSelect: (id: number) => void;
}

interface CategoryCardProps {
  category: Subcategory;
}

const CategoryBar = ({
  categories,
  selected,
  onSelect
}: CategoryBarProps) => {
  return (
    <div className="flex overflow-x-auto pb-2 justify-between">
        <div className="flex gap-4">
            {categories.map((category) => (
                <button
                key={category.id}
                onClick={() => onSelect(category.id)}
                className={`whitespace-nowrap px-5 py-2 rounded-full font-semibold border-2 cursor-pointer hover:bg-black hover:text-white ${
                    selected === category.id
                    ? "bg-black text-white"
                    : "bg-white-100 text-black"
                }`}
                >
                {category.name}
                </button>
            ))}
        </div>
      
        <button
          className={`whitespace-nowrap px-5 py-2 rounded-full font-semibold border-2 bg-white-100 text-black cursor-pointer hover:bg-black hover:text-white`}
        >
          View All
        </button>
    </div>
  );
};

const CategoryCard = ({ category }: CategoryCardProps) => {
    const [active, setActive] = useState(false);

    return (
        <div
            onMouseEnter={() => setActive(true)}
            onMouseLeave={() => setActive(false)}
            className={`relative h-[250px] rounded-xl bg-cover bg-center flex overflow-hidden transition-all duration-500 ${
                active ? "min-w-[500px]" : "min-w-[450px]"
            }`}
            style={{
              backgroundImage: `url(${category.image})`,
            }}
        >
            <div
              className={`absolute inset-0 transition-colors duration-500 ${
                active ? "bg-gray-500/60":"bg-black/60 " 
              }`}
            />

            <div className="relative z-10 p-4 text-white w-full">

                <div className="flex justify-between">
                    <h2 className="text-2xl font-bold mb-4">
                        {category.title}
                    </h2>

                    <ArrowCircleRightRounded
                        fontSize="large"
                        className={`transition-all duration-300 ${
                        active
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-3"
                        }`}
                    />
                </div>
               
                <p className="text-justify">
                {category.desc}
                </p>
            </div>

            
        </div>    );
};
  
const HomeProductCategorySection = () => {
    const [selected, setSelected] = useState(categories[0].id);
  
    const selectedCategory = categories.find(
      (category) => category.id === selected
    );
  
    return (
      <div className="px-8 py-12">
        <CategoryBar
          categories={categories}
          selected={selected}
          onSelect={setSelected}
        />
  
        <div className="flex gap-6 overflow-x-auto mt-6">
          {selectedCategory?.subcategories.map((subcategory) => (
            <CategoryCard key={subcategory.id} category={subcategory} />
          ))}
        </div>
      </div>
    );
  };

export default HomeProductCategorySection;