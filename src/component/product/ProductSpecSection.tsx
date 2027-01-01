

const ProductSpecsSection = () => {
    return (
        <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-bold">
                Product Specifications
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                <div className="flex flex-col gap-2 p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                    <p className="text-sm text-gray-500">Product Type</p>
                    <h2 className="text-lg font-bold">Organic Fertilizer</h2>
                </div>

                <div className="flex flex-col gap-2 p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                    <p className="text-sm text-gray-500">Net Weight</p>
                    <h2 className="text-lg font-bold">1 kg</h2>
                </div>

                <div className="flex flex-col gap-2 p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                    <p className="text-sm text-gray-500">Application</p>
                    <h2 className="text-lg font-bold">Soil Application</h2>
                </div>

                <div className="flex flex-col gap-2 p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                    <p className="text-sm text-gray-500">Suitable For</p>
                    <h2 className="text-lg font-bold">Indoor & Outdoor Plants</h2>
                </div>

                <div className="flex flex-col gap-2 p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                    <p className="text-sm text-gray-500">Material</p>
                    <h2 className="text-lg font-bold">Natural Ingredients</h2>
                </div>

                <div className="flex flex-col gap-2 p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                    <p className="text-sm text-gray-500">Packaging</p>
                    <h2 className="text-lg font-bold">Resealable Bag</h2>
                </div>

            </div>
        </div>
    );
};

export default ProductSpecsSection;