import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();


export function CartProvider({ children }) {

    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart) : [];
    });
    const addToCart = (product) => {
        const existingProduct = cartItems.find((item) => item.id === product.id);

        if (existingProduct) {
            setCartItems(
                cartItems.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
            )
        } else {
            setCartItems([...cartItems, { ...product, quantity: 1 }])
        }

    }

    const increaseQuantity = (id) => {
        setCartItems(cartItems.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));

    }

    const decreaseQuantity = (id) => {
        setCartItems(cartItems.map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item).filter((item) => item.quantity > 0));

    }

    const removeItem = (id) => {
        setCartItems(cartItems.filter((item) => item.id !== id));

    };

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    return (
        <CartContext.Provider value={{
            cartItems, addToCart, increaseQuantity, decreaseQuantity, removeItem,
        }}>
            {children}
        </CartContext.Provider>
    );
}