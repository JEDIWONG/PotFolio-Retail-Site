interface UsageTip {
    title: string;
    desc: string;
}

interface PlantingTipSectionProps {
    categoryIds?: number[];
}

const usageTips: Record<number, UsageTip[]> = {
    1: [
        {
            title: "Soil Preparation",
            desc: "Use well-draining soil mixed with perlite and organic matter to prevent waterlogging and support healthy root development."
        },
        {
            title: "Proper Watering",
            desc: "Check the top few centimetres of soil before watering. Water thoroughly when the soil begins to dry."
        },
        {
            title: "Leaf Maintenance",
            desc: "Wipe leaves gently with a damp cloth to remove dust and maintain healthy foliage."
        },
        {
            title: "Support & Growth",
            desc: "Provide a moss pole or suitable climbing support as the plant develops larger leaves."
        }
    ],

    2: [
        {
            title: "Outdoor Placement",
            desc: "Choose a suitable outdoor location based on the plant's sunlight and environmental requirements."
        },
        {
            title: "Soil Preparation",
            desc: "Use suitable garden soil with good drainage to encourage healthy root development."
        },
        {
            title: "Watering Routine",
            desc: "Monitor soil moisture regularly and adjust watering based on rainfall and weather conditions."
        },
        {
            title: "Regular Pruning",
            desc: "Remove dead or damaged leaves and branches to maintain healthy growth."
        }
    ],

    3: [
        {
            title: "Choose the Right Size",
            desc: "Select a pot that provides sufficient room for root development without being excessively large."
        },
        {
            title: "Ensure Proper Drainage",
            desc: "Choose pots with drainage holes to allow excess water to escape and reduce the risk of root rot."
        },
        {
            title: "Use Suitable Soil",
            desc: "Fill the pot with a growing medium appropriate for your plant's specific requirements."
        },
        {
            title: "Regular Cleaning",
            desc: "Clean the pot periodically to remove dirt, mineral deposits, and accumulated debris."
        }
    ],

    4: [
        {
            title: "Follow Recommended Dosage",
            desc: "Apply the fertilizer according to the recommended quantity stated on the product packaging."
        },
        {
            title: "Apply at the Right Time",
            desc: "Follow the recommended application schedule and consider the plant's growth stage."
        },
        {
            title: "Avoid Over-Fertilizing",
            desc: "Excessive fertilizer can damage plant roots and affect healthy growth. Avoid applying more than recommended."
        },
        {
            title: "Proper Storage",
            desc: "Store fertilizer in a cool, dry place and keep the packaging securely sealed after use."
        }
    ]
};

const PlantingTipSection = ({
    categoryIds = []
}: PlantingTipSectionProps) => {

    const selectedCategoryId = categoryIds.find(
        (id) => usageTips[id]
    );

    const tips = selectedCategoryId
        ? usageTips[selectedCategoryId]
        : [];

    const isPlant = [1, 2].includes(selectedCategoryId ?? 0);

    return (
        <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-bold">
                {isPlant ? "Planting Tips" : "Usage Tips"}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {tips.map((tip, index) => (
                    <div
                        key={index}
                        className="bg-gray-50 rounded-2xl p-6 border border-gray-200"
                    >
                        <h2 className="font-semibold text-lg mb-2">
                            {String(index + 1).padStart(2, "0")}. {tip.title}
                        </h2>

                        <p className="text-sm text-gray-500 leading-relaxed">
                            {tip.desc}
                        </p>
                    </div>
                ))}

            </div>
        </div>
    );
};

export default PlantingTipSection;