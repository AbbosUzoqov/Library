import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const bookService = {
  getAllBooks: async () => {
    try {
      const response = await api.get('/books/');
      return response.data;
    } catch (error) {
      console.error('Ошибка получения книг:', error);
      throw error;
    }
  },

  getBookById: async (id) => {
    try {
      const response = await api.get(`/books/${id}`);
      return response.data;
    } catch (error) {
      console.error('Ошибка получения книги:', error);
      throw error;
    }
  },

  addBook: async (book) => {
    try {
      const response = await api.post('/books/', book);
      return response.data;
    } catch (error) {
      console.error('Ошибка добавления книги:', error);
      throw error;
    }
  },

  updateBook: async (id, book) => {
    try {
      const response = await api.put(`/books/${id}`, book);
      return response.data;
    } catch (error) {
      console.error('Ошибка обновления книги:', error);
      throw error;
    }
  },

  deleteBook: async (id) => {
    try {
      await api.delete(`/books/${id}`);
      return true;
    } catch (error) {
      console.error('Ошибка удаления книги:', error);
      throw error;
    }
  },
};