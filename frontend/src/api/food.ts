import api from './axiosInstance';

export const getAllFoodItems = () => api.get('/food');
export const getFoodItemsByCategory = (categoryId: number) => api.get(`/food/category/${categoryId}`);
export const createFoodItem = (data: any) => api.post('/food', data);
export const updateFoodItem = (id: number, data: any) => api.put(`/food/${id}`, data);
export const deleteFoodItem = (id: number) => api.delete(`/food/${id}`);
