import { AddRounded, RemoveRounded, DeleteOutlineRounded } from "@mui/icons-material";
import { Button, IconButton } from "@mui/material";

interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

interface ProductCartItemProps {
    item: CartItem;
    onQuantityChange: (id: number, amount: number) => void;
    onRemove: (id: number) => void;
}

const ProductCartItem = ({
    item,
    onQuantityChange,
    onRemove
}: ProductCartItemProps) => {
    return (
        <div className="flex flex-col sm:flex-row items-center gap-5 p-5 ">

            <img
                src={item.image}
                alt={item.name}
                className="w-full sm:w-32 h-32 object-cover rounded-xl"
            />

            <div className="flex flex-col flex-1 gap-2 w-full">
                <h2 className="text-lg font-bold">
                    {item.name}
                </h2>

                <div className="flex justify-between">
                    <p className="text-gray-500">
                        RM {Number(item.price).toFixed(2)} Per Unit
                    </p>

                    <p className="font-bold">
                        RM {(item.price * item.quantity).toFixed(2)}
                    </p>
                </div>

                <div className="flex justify-between">
                    <div className="flex items-center gap-3">
                        <IconButton
                            size="small"
                            onClick={() => onQuantityChange(item.id, -1)}
                        >
                            <RemoveRounded />
                        </IconButton>

                        <span className="font-semibold">
                            {item.quantity}
                        </span>

                        <IconButton
                            size="small"
                            onClick={() => onQuantityChange(item.id, 1)}
                        >
                            <AddRounded />
                        </IconButton>
                    </div>

                    <Button
                        color="error"
                        onClick={() => onRemove(item.id)}
                        variant="text"
                    >
                        <DeleteOutlineRounded />
                        <span className="text-sm font-bold">Remove</span>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ProductCartItem;