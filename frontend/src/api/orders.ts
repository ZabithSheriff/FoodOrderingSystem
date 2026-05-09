import api from './axiosInstance';

export const placeOrder = (data: any) => api.post('/orders', data);
export const getMyOrders = () => api.get('/orders/my');
export const clearMyOrders = () => api.delete('/orders/my/clear');
export const getAllOrders = () => api.get('/orders');
export const updateOrderStatus = (id: number, status: string) => api.put(`/orders/${id}/status?status=${status}`);
export const clearAllOrders = () => api.delete('/orders/admin/clear');
export const clearUserOrdersById = (userId: number) => api.delete(`/orders/admin/user/${userId}/clear`);
export const processPayment = (orderId: number) => api.post(`/payments/order/${orderId}/process`);
