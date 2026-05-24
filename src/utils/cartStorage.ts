import type { Product, CartItem } from "../types/product";

const CART_KEY = "cart";

export const getCart = (): CartItem[] => {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
};

export const saveCart = (cart: CartItem[]): void => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const addToCart = (product: Product): void => {
    const cart = getCart();

    const existing = cart.find(item => item.product.id === product.id);

    if (existing) {
        existing.cantidad++;
    } else {
        cart.push({ product, cantidad: 1 });
    }

    saveCart(cart);
};

export const removeFromCart = (productId: number): void => {
    const updated = getCart().filter(item => item.product.id !== productId);
    saveCart(updated);
};