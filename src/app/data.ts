export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    imageUrl: string;
}
export const products: Product[] = [
    {
        id: 1,
        name: "Hoodie",
        price: 29.99,
        description: "A comfortable hoodie for everyday wear.",
        imageUrl: "https://example.com/hoodie.jpg"
    },
    {
        id: 2,
        name: "T-Shirt",
        price: 19.99,
        description: "A classic t-shirt for casual occasions.",
        imageUrl: "https://example.com/tshirt.jpg"

    },
    {
        id: 3,
        name: "Jeans",
        price: 39.99,
        description: "Stylish jeans for a modern look.",
        imageUrl: "https://example.com/jeans.jpg"
    },
    {
        id: 4,
        name: "Jeans",
        price: 39.99,
        description: "Stylish jeans for a modern look.",
        imageUrl: "https://example.com/jeans.jpg"
    }
    
];