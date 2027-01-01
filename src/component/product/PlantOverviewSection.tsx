import {
    WaterDropRounded,
    LightModeRounded,
    YardRounded
} from "@mui/icons-material";
import type { SvgIconProps } from "@mui/material";
import type { ComponentType } from "react";

interface ProductSpec {
    label: string;
    value: string;
    icon?: ComponentType<SvgIconProps>;
    color?: string;
}

interface ProductOverviewSectionProps {
    categoryIds?: number[];
}

const productSpecs: Record<number, ProductSpec[]> = {
    1: [
        {
            label: "Water",
            value: "200 - 300 ml",
            icon: WaterDropRounded,
            color: "text-blue-500"
        },
        {
            label: "Light",
            value: "4 - 6 hours",
            icon: LightModeRounded,
            color: "text-amber-500"
        },
        {
            label: "Fertilizer",
            value: "5 - 10 g",
            icon: YardRounded,
            color: "text-green-600"
        }
    ],

    2: [
        {
            label: "Water",
            value: "500 - 800 ml",
            icon: WaterDropRounded,
            color: "text-blue-500"
        },
        {
            label: "Light",
            value: "6 - 8 hours",
            icon: LightModeRounded,
            color: "text-amber-500"
        },
        {
            label: "Fertilizer",
            value: "10 - 15 g",
            icon: YardRounded,
            color: "text-green-600"
        }
    ],

    3: [
        {
            label: "Product Type",
            value: "Ceramic Flower Pot"
        },
        {
            label: "Material",
            value: "Ceramic"
        },
        {
            label: "Pot Diameter",
            value: "20 cm"
        },
        {
            label: "Drainage",
            value: "Drainage Hole"
        },
        {
            label: "Suitable For",
            value: "Indoor & Outdoor Plants"
        },
        {
            label: "Colour",
            value: "Matte White"
        }
    ],

    4: [
        {
            label: "Product Type",
            value: "Organic Fertilizer"
        },
        {
            label: "Net Weight",
            value: "1 kg"
        },
        {
            label: "Application",
            value: "Soil Application"
        },
        {
            label: "Suitable For",
            value: "Indoor & Outdoor Plants"
        },
        {
            label: "Material",
            value: "Natural Ingredients"
        },
        {
            label: "Packaging",
            value: "Resealable Bag"
        }
    ]
};

const ProductOverviewSection = ({
    categoryIds = []
}: ProductOverviewSectionProps) => {

    const selectedCategoryId = categoryIds.find(
        (id) => productSpecs[id]
    );
    
    const specs = selectedCategoryId
        ? productSpecs[selectedCategoryId]
        : [];
    
    const isPlant = [1, 2].includes(selectedCategoryId ?? 0);
    
    return (
        <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-bold">
                {isPlant ? "Overview" : "Product Specifications"}
            </h1>

            <div className={`grid grid-cols-3 mx-10 gap-5`}>
                {specs.map((spec, index) => {
                    const Icon = spec.icon;

                    return (
                        <div
                            key={index}
                            className={`rounded-xl border border-gray-200 bg-white shadow-sm
                                ${isPlant
                                    ? "flex items-center gap-4 p-5"
                                    : "flex flex-col gap-2 p-5"
                                }
                            `}
                        >
                            {isPlant && Icon && (
                                <Icon
                                    className={spec.color}
                                    sx={{ fontSize: 40 }}
                                />
                            )}

                            <div className="flex flex-col gap-1">
                                <p className={`${isPlant ? "text-lg" : "text-sm text-gray-500"} font-bold`}>
                                    {spec.value}
                                </p>

                                <h2 className={`${isPlant ? "text-sm text-gray-500" : "text-lg font-bold"}`}>
                                    {spec.label}
                                </h2>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProductOverviewSection;