export interface Product {
    id: number;
    name: string;
    desc: string;
    price: number;
    image: string;
    categoryIds: number[];
    subcategoryIds: number[];
    stock: number;
    isFeatured: boolean;
}