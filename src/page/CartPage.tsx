import { useState } from "react";
import ProductCartItem from "../component/cart/ProductCartItem";
import ProductCartSummary from "../component/cart/ProductCartSummary";
import { LocalShippingRounded, SecurityRounded } from "@mui/icons-material";
import { Divider } from "@mui/material";
import type { CartItem } from "../types/CartItem";

const CartPage = () => {
    const [cart, setCart] = useState<CartItem[]>(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) as CartItem[] : [];
    });

    const updateCart = (updatedCart: CartItem[]) => {
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const handleQuantityChange = (id: number, amount: number) => {
        const updatedCart = cart.map((item) =>
            item.id === id
                ? { ...item, quantity: Math.max(1, item.quantity + amount) }
                : item
        );

        updateCart(updatedCart);
    };

    const handleRemoveItem = (id: number) => {
        const updatedCart = cart.filter((item) => item.id !== id);
        updateCart(updatedCart);
    };

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="flex flex-col gap-6 pt-20 px-6 min-h-[100vh] md:px-16">

            {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                    <p className="text-xl font-semibold">
                        Your cart is empty.
                    </p>

                    <p className="text-gray-500">
                        Browse our collection and find something you love.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-2 ">
                        {/* Cart Items */}
                        <div className="flex flex-col gap-4 border border-gray-200 rounded-xl px-5 py-5">
                            <div className="flex gap-3">
                                <h1 className="text-2xl font-bold">
                                    Shopping Cart
                                </h1>

                                <p className="text-gray-500 mt-2">
                                    {cart.length} product(s)
                                </p>
                            </div>

                            {cart.map((item, index) => (
                                <div key={item.id}>
                                    <ProductCartItem
                                        item={item}
                                        onQuantityChange={handleQuantityChange}
                                        onRemove={handleRemoveItem}
                                    />

                                    {index !== cart.length - 1 && <Divider />}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-10">
                        <ProductCartSummary
                            subtotal={totalPrice}
                        />

                        <div className="border border-gray-200 rounded-xl p-6 h-fit flex flex-col gap-5">
                            <div className="flex gap-3 items-center">
                                <LocalShippingRounded/>
                                <div className="flex-cols">
                                    <p className="font-bold">Free Shipping</p>
                                    <p className="text-gray-700">On Orders Over RM 100</p>
                                </div>
                            </div>

                            <div className="flex gap-3 items-center">
                                <SecurityRounded/>
                                <div className="flex-cols">
                                    <p className="font-bold">Secure Packaging</p>
                                    <p className="text-gray-700">Plants are safely packed & secured</p>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            )}
        </div>
    );
};

export default CartPage;