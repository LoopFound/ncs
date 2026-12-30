"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { MAX_LINE_QUANTITY } from '@/lib/checkout';
import { readSavedCart, writeSavedCart } from '@/lib/cart-storage';

export interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
    category: string;
}

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: Omit<CartItem, 'quantity'>) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    cartCount: number;
    cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const hasLoadedCart = useRef(false);

    // Load cart from localStorage on mount
    useEffect(() => {
        const timer = window.setTimeout(() => {
            setCartItems(readSavedCart());
            hasLoadedCart.current = true;
        }, 0);

        return () => window.clearTimeout(timer);
    }, []);

    // Save cart to localStorage on change
    useEffect(() => {
        if (!hasLoadedCart.current) return;
        writeSavedCart(cartItems);
    }, [cartItems]);

    const addToCart = (item: Omit<CartItem, 'quantity'>) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(i => i.id === item.id);
            if (existingItem) {
                return prevItems.map(i =>
                    i.id === item.id ? { ...i, quantity: Math.min(MAX_LINE_QUANTITY, i.quantity + 1) } : i
                );
            }
            return [...prevItems, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (id: string) => {
        setCartItems(prevItems => prevItems.filter(i => i.id !== id));
    };

    const updateQuantity = (id: string, quantity: number) => {
        if (quantity < 1) return;
        setCartItems(prevItems =>
            prevItems.map(i => i.id === id ? { ...i, quantity: Math.min(MAX_LINE_QUANTITY, quantity) } : i)
        );
    };

    const clearCart = () => setCartItems([]);

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartCount,
            cartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
