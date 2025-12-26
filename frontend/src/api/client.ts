import axios from 'axios';
import type { Book, ReadingStatus, SearchBooksResponse, StartReadingRequest } from '../types';

const API_BASE_URL = 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  // ヘルスチェック
  healthCheck: async () => {
    const response = await apiClient.get('/api/health');
    return response.data;
  },

  // 本を検索
  searchBooks: async (query: string, maxResults: number = 10): Promise<SearchBooksResponse> => {
    const response = await apiClient.post<SearchBooksResponse>('/api/books/search', {
      query,
      max_results: maxResults,
    });
    return response.data;
  },

  // 本の詳細を取得
  getBook: async (bookId: string): Promise<Book> => {
    const response = await apiClient.get<Book>(`/api/books/${bookId}`);
    return response.data;
  },

  // 読書を開始
  startReading: async (request: StartReadingRequest) => {
    const response = await apiClient.post('/api/reading/start', request);
    return response.data;
  },

  // 読書を停止
  stopReading: async () => {
    const response = await apiClient.post('/api/reading/stop');
    return response.data;
  },

  // 現在のステータスを取得
  getReadingStatus: async (): Promise<ReadingStatus> => {
    const response = await apiClient.get<ReadingStatus>('/api/reading/status');
    return response.data;
  },
};
