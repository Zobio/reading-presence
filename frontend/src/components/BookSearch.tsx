import { useState } from 'react';
import { Search } from 'lucide-react';
import type { Book } from '../types';
import { api } from '../api/client';

interface BookSearchProps {
  onBookSelect: (book: Book) => void;
}

export function BookSearch({ onBookSelect }: BookSearchProps) {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await api.searchBooks(query);
      setBooks(response.books);
      if (response.books.length === 0) {
        setError('本が見つかりませんでした');
      }
    } catch (err) {
      setError('検索に失敗しました。バックエンドが起動しているか確認してください。');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSearch} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="本のタイトルを入力..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Search size={20} />
            {loading ? '検索中...' : '検索'}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 mb-4 bg-red-100 border border-red-400 text-red-700 rounded-lg dark:bg-red-900 dark:border-red-700 dark:text-red-200">
          {error}
        </div>
      )}

      {books.length > 0 && (
        <div className="grid gap-4 max-h-96 overflow-y-auto">
          {books.map((book) => (
            <div
              key={book.id}
              onClick={() => onBookSelect(book)}
              className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition dark:border-gray-700 dark:hover:bg-gray-800"
            >
              {book.thumbnail && (
                <img
                  src={book.thumbnail}
                  alt={book.title}
                  className="w-16 h-24 object-cover rounded"
                />
              )}
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1 dark:text-white">{book.title}</h3>
                <p className="text-gray-600 text-sm mb-2 dark:text-gray-400">{book.author}</p>
                {book.description && (
                  <p className="text-gray-500 text-sm line-clamp-2 dark:text-gray-500">
                    {book.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
