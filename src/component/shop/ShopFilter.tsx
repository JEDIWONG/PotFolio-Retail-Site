import { useState } from "react";
import {
    Button,
    Typography,
    Slider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    FormControlLabel,
    Checkbox,
} from "@mui/material";

import {
    ExpandMoreRounded,
    MenuRounded,
    RestartAltRounded,
} from "@mui/icons-material";

import categories from "../../data/categories.json";
import products from "../../data/products.json";

interface ShopFilters {
    categoryId: number[];
    subcategoryId: number[];
    minPrice: number;
    maxPrice: number;
}

interface ShopFilterProps {
    onApply?: (filters: ShopFilters) => void;
}

const ShopFilter = ({ onApply }: ShopFilterProps) => {
    const [open, setOpen] = useState(false);

    const [selectedCategory, setSelectedCategory] = useState<number[]>([]);
    const [selectedSubcategory, setSelectedSubcategory] = useState<number[]>([]);
    const [priceRange, setPriceRange] = useState<number[]>([0, 200]);

    const [showAllCategories, setShowAllCategories] = useState(false);
    const [showAllSubcategories, setShowAllSubcategories] = useState(false);

    const handleReset = () => {
        setSelectedCategory([]);
        setSelectedSubcategory([]);
        setPriceRange([0, 200]);
    };

    const handleApply = () => {
        onApply?.({
            categoryId: selectedCategory,
            subcategoryId: selectedSubcategory,
            minPrice: priceRange[0],
            maxPrice: priceRange[1],
        });
    };

    return (
        <div className="w-full lg:w-[350px] shrink-0">

            <div className="lg:hidden mb-5">
                <Button
                    startIcon={<MenuRounded />}
                    onClick={() => setOpen(!open)}
                    variant="outlined"
                    sx={{
                        color: "black",
                        borderColor: "black",
                        borderRadius: "12px",
                    }}
                >
                    {open ? "Hide Filters" : "Show Filters"}
                </Button>
            </div>

            <div
                className={`${
                    open ? "flex" : "hidden"
                } lg:flex flex-col gap-8 bg-white shadow-sm px-10 pt-10 pb-20`}
            >

                <div className="flex justify-between">

                    <h1 className="text-lg  text-gray-700">
                        Filters
                    </h1>

                    <Button
                        variant="outlined"
                        startIcon={<RestartAltRounded />}
                        onClick={handleReset}
                        sx={{
                            color: "gray",
                            borderColor: "gray",
                            borderRadius: "20px",
                            lineClamp:1,
                            
                        }}
                    >
                        Clear All
                    </Button>

                </div>

                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4 ">

                        {/* Category */}
                        <Accordion
                            disableGutters
                            defaultExpanded
                            elevation={0}
                            sx={{
                                "&:before": { display: "none" },
                                borderBottom: "1px solid #e5e7eb",
                            }}
                        >
                            <AccordionSummary expandIcon={<ExpandMoreRounded />}>
                                <Typography className="font-semibold">
                                    Category
                                </Typography>
                            </AccordionSummary>

                            <AccordionDetails>
                                <div className="flex flex-col gap-2">
                                    {categories
                                        .map((category) => {
                                            const count = products.filter((product) =>
                                                product.categoryIds.includes(category.id)
                                            ).length;

                                            return {
                                                ...category,
                                                count,
                                            };
                                        })
                                        .slice(0, showAllCategories ? undefined : 4)
                                        .map((category) => (
                                            <FormControlLabel
                                                key={category.id}
                                                control={
                                                    <Checkbox
                                                        disabled={category.count === 0}
                                                        checked={selectedCategory.includes(category.id)}
                                                        onChange={(e) => {
                                                            if (e.target.checked) {
                                                                setSelectedCategory([
                                                                    ...selectedCategory,
                                                                    category.id,
                                                                ]);
                                                            } else {
                                                                setSelectedCategory(
                                                                    selectedCategory.filter(
                                                                        (id) => id !== category.id
                                                                    )
                                                                );
                                                            }
                                                        }}
                                                        sx={{
                                                            color: "black",
                                                            "&.Mui-checked": {
                                                                color: "black",
                                                            },
                                                        }}
                                                    />
                                                }
                                                label={`${category.name} (${category.count})`}
                                            />
                                        ))}

                                    {categories.length>4&&<Button
                                        onClick={() => setShowAllCategories(!showAllCategories)}
                                        sx={{
                                            textTransform: "none",
                                        }}
                                    >
                                        {showAllCategories ? "Show Less" : "Show More"}
                                    </Button>}
                                </div>
                            </AccordionDetails>
                        </Accordion>

                        {/* Subcategory */}
                        <Accordion
                            disableGutters
                            defaultExpanded
                            elevation={0}
                            sx={{
                                "&:before": { display: "none" },
                                borderBottom: "1px solid #e5e7eb",
                            }}
                        >
                            <AccordionSummary expandIcon={<ExpandMoreRounded />}>
                                <Typography className="font-semibold">
                                    Subcategory
                                </Typography>
                            </AccordionSummary>

                            <AccordionDetails>
                                <div className="flex flex-col gap-2">
                                    {categories
                                        .flatMap((category) => category.subcategories)
                                        .map((subcategory) => {
                                            const count = products.filter((product) =>
                                                product.subcategoryIds.includes(subcategory.id)
                                            ).length;

                                            return {
                                                ...subcategory,
                                                count,
                                            };
                                        })
                                        .slice(0, showAllSubcategories ? undefined : 4)
                                        .map((subcategory) => (
                                            <FormControlLabel
                                                key={subcategory.id}
                                                control={
                                                    <Checkbox
                                                        disabled={subcategory.count === 0}
                                                        checked={selectedSubcategory.includes(
                                                            subcategory.id
                                                        )}
                                                        onChange={(e) => {
                                                            if (e.target.checked) {
                                                                setSelectedSubcategory([
                                                                    ...selectedSubcategory,
                                                                    subcategory.id,
                                                                ]);
                                                            } else {
                                                                setSelectedSubcategory(
                                                                    selectedSubcategory.filter(
                                                                        (id) => id !== subcategory.id
                                                                    )
                                                                );
                                                            }
                                                        }}
                                                        sx={{
                                                            color: "black",
                                                            "&.Mui-checked": {
                                                                color: "black",
                                                            },
                                                        }}
                                                    />
                                                }
                                                label={`${subcategory.title} (${subcategory.count})`}
                                            />
                                        ))}

                                    <Button
                                        onClick={() =>
                                            setShowAllSubcategories(!showAllSubcategories)
                                        }
                                        sx={{
                                            textTransform: "none",                                            
                                        }}
                                    >
                                        {showAllSubcategories ? "Show Less" : "Show More"}
                                    </Button>
                                </div>
                            </AccordionDetails>
                        </Accordion>

                    </div>

                    <div className="flex flex-col gap-4">
                        <Typography >
                            Price Range
                        </Typography>

                        <Slider
                            value={priceRange}
                            onChange={(_, value) => {
                                if (Array.isArray(value)) {
                                    setPriceRange(value);
                                }
                            }}
                            valueLabelDisplay="auto"
                            min={0}
                            max={200}
                            step={5}
                            sx={{ color: "black" }}
                        />

                        <div className="flex justify-between text-sm">
                            <p>RM {priceRange[0]}</p>
                            <p>RM {priceRange[1]}</p>
                        </div>
                    </div>

                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3">
                    <Button
                        variant="contained"
                        onClick={handleApply}
                        sx={{
                            backgroundColor: "black",
                            borderRadius: "12px",
                            padding: "12px",
                        }}
                    >
                        Apply Filters
                    </Button>

                    
                </div>

            </div>
        </div>
    );
};

export default ShopFilter;