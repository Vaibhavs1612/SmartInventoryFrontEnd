// src/apiService.js
import axios from 'axios';

// const API_BASE_URL = 'https://localhost:7068/api';
const API_BASE_URL = 'http://localhost:9090/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const apiService = {
  
  // Auth APIs
  async register(data) {
    const response = await axiosInstance.post('/auth/register', data);
    return response.data;
  },

  async login(data) {
    const response = await axiosInstance.post('/auth/login', data);
    return response.data;
  },

  async addCoworker(data) {
    const response = await axiosInstance.post('/auth/add-coworker', data);
    return response.data;
  },

  async getCoworkers() {
    const response = await axiosInstance.get('/auth/coworkers');
    return response.data;
  },

  async deleteCoworker(id) {
    const response = await axiosInstance.delete(`/auth/delete-coworker/${id}`);
    return response.data;
  },

  // Category APIs
  async getCategories() {
    const response = await axiosInstance.get('/category');
    return response.data;
  },

  async addCategory(data) {
    const response = await axiosInstance.post('/category', data);
    return response.data;
  },

  async getCategoryItemCounts() {
    const response = await axiosInstance.get('/category/item-counts');
    return response.data;
  },

  async getCategoryCount() {
    const response = await axiosInstance.get('/category/count');
    return response.data;
  },

  async getCategoryById(id) {
    const response = await axiosInstance.get(`/category/${id}`);
    return response.data;
  },

  async updateCategory(id, data) {
    const response = await axiosInstance.put(`/category/${id}`, data);
    return response.data;
  },

  async deleteCategory(id) {
    const response = await axiosInstance.delete(`/category/${id}`);
    return response.data;
  },

  // Item APIs
  async getItems() {
    const response = await axiosInstance.get('/item');
    return response.data;
  },

  async addItem(data) {
    const response = await axiosInstance.post('/item', data);
    return response.data;
  },

  async getRestockItems() {
    const response = await axiosInstance.get('/item/restock');
    return response.data;
  },

  async getItemCount() {
    const response = await axiosInstance.get('/item/count');
    return response.data;
  },

  async getItemById(id) {
    const response = await axiosInstance.get(`/item/${id}`);
    return response.data;
  },

  async updateItem(id, data) {
    const response = await axiosInstance.put(`/item/${id}`, data);
    return response.data;
  },

  async deleteItem(id) {
    const response = await axiosInstance.delete(`/item/${id}`);
    return response.data;
  },

  // Stock APIs
  async getTotalStock() {
    const response = await axiosInstance.get('/stock/total');
    return response.data;
  },

  async adjustStock(data) {
    const response = await axiosInstance.post('/stock/adjust', data);
    return response.data;
  },

  async updateStock(data) {
    const response = await axiosInstance.post('/stock/update', data);
    return response.data;
  },

  async getStocks() {
    const response = await axiosInstance.get('/stock');
    return response.data;
  },

  async getStockByItemId(itemId) {
    const response = await axiosInstance.get(`/stock/${itemId}`);
    return response.data;
  },

  //notification 

    // ✅ Save FCM Device Token API
  async saveDeviceToken(userId, fcmToken) {
    const response = await axiosInstance.post('/Notification/save-device-token', {
      userId,
      token: fcmToken,
    });
    return response.data;
  },
  

};

export default apiService;
