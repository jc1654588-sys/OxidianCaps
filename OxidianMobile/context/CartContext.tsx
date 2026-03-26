import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: any) => {
    const [cart, setCart] = useState<any[]>([]);


    useEffect(() => {
        const loadCart = async () => {
            const savedCart = await AsyncStorage.getItem('oxidian_cart');
            if (savedCart) setCart(JSON.parse(savedCart));
        };
        loadCart();
    }, []);


    useEffect(() => {
        AsyncStorage.setItem('oxidian_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product: any, quantity: number) => {
        setCart(prev => {
            const existing = prev.find(item => item.id_gorra === product.id_gorra);
            if (existing) {
                return prev.map(item =>
                    item.id_gorra === product.id_gorra
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { ...product, quantity }];
        });
    };

    const removeFromCart = (id: string) => {
        setCart(prev => prev.filter(item => item.id_gorra !== id));
    };

    const clearCart = () => setCart([]);

    const total = cart.reduce((acc, item) => acc + (item.precio * item.quantity), 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);