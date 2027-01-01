
const ProductUsageTipsSection = () => {
    const tips = [
        {
            title: "01. Follow Application Instructions",
            desc: "Always follow the recommended application quantity and frequency stated on the product packaging."
        },
        {
            title: "02. Prepare Before Use",
            desc: "Prepare the required tools and ensure the surrounding area is suitable before applying the product."
        },
        {
            title: "03. Proper Storage",
            desc: "Keep the product in a cool, dry place away from direct sunlight and excessive moisture."
        },
        {
            title: "04. Regular Maintenance",
            desc: "Inspect the product regularly and clean or maintain it according to its material and intended purpose."
        }
    ];

    return (
        <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-bold">
                Usage Tips
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tips.map((tip, index) => (
                    <div
                        key={index}
                        className="bg-gray-50 rounded-2xl p-6 border border-gray-200"
                    >
                        <h2 className="font-semibold text-lg mb-2">
                            {tip.title}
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

export default ProductUsageTipsSection;