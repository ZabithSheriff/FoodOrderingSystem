import api from './axiosInstance';

export const getCart = () => api.get('/cart');
export const addToCart = (data: any) => api.post('/cart/add', data);
export const updateCartItem = (itemId: number, data: any) => api.put(`/cart/item/${itemId}`, data);
export const removeCartItem = (itemId: number) => api.delete(`/cart/item/${itemId}`);
export const clearCart = () => api.delete('/cart/clear');
