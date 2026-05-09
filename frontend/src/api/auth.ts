import api from './axiosInstance';

export const signUp = (data: any) => api.post('/auth/signup', data);
export const signIn = (data: any) => api.post('/auth/signin', data);
