interface ProductCartSummaryProps {
    subtotal: number;
}

const ProductCartSummary = ({ subtotal }: ProductCartSummaryProps) => {

    var shippingFees = 5;

    var totalPrice = subtotal + shippingFees; 

    return (
        <div className="border border-gray-200 rounded-xl p-6 h-fit flex flex-col gap-5">

            <h2 className="text-xl font-bold">
                Order Summary
            </h2>

            <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">
                    RM {subtotal.toFixed(2)}
                </span>
            </div>

            <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="font-semibold">
                    RM {shippingFees.toFixed(2)}
                </span>
            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between">
                <span className="font-bold">Total</span>
                <span className="text-xl font-bold">
                    RM {totalPrice.toFixed(2)}
                </span>
            </div>

            <button className="bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
                Proceed to Checkout
            </button>
        </div>
    );
};

export default ProductCartSummary;