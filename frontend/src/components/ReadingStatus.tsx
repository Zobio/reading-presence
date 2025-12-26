import { useEffect, useState } from 'react';
import { BookOpen, Play, Square } from 'lucide-react';
import type { Book } from '../types';
import { api } from '../api/client';

interface ReadingStatusProps {
  currentBook: Book | null;
  onStartReading: () => void;
  onStopReading: () => void;
}

export function ReadingStatus({ currentBook, onStartReading, onStopReading }: ReadingStatusProps) {
  const [isReading, setIsReading] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [note, setNote] = useState('');

  useEffect(() => {
    // 初回ロード時にステータスを取得
    const fetchStatus = async () => {
      try {
        const status = await api.getReadingStatus();
        setIsReading(status.active);
        setElapsedTime(status.elapsed_seconds);
      } catch (err) {
        console.error('Failed to fetch status:', err);
      }
    };
    fetchStatus();
  }, []);

  useEffect(() => {
    if (!isReading) {
      setElapsedTime(0);
      return;
    }

    const interval = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isReading]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = async () => {
    if (!currentBook) return;

    try {
      await api.startReading({
        title: currentBook.title,
        author: currentBook.author,
        note: note || undefined,
      });
      setIsReading(true);
      setElapsedTime(0);
      onStartReading();
    } catch (err) {
      console.error('Failed to start reading:', err);
      alert('読書の開始に失敗しました。Discordが起動しているか確認してください。');
    }
  };

  const handleStop = async () => {
    try {
      await api.stopReading();
      setIsReading(false);
      setElapsedTime(0);
      setNote('');
      onStopReading();
    } catch (err) {
      console.error('Failed to stop reading:', err);
      alert('読書の停止に失敗しました');
    }
  };

  return (
    <div className="w-full p-6 border border-gray-200 rounded-lg dark:border-gray-700">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen size={24} className="dark:text-white" />
        <h2 className="text-xl font-bold dark:text-white">現在読んでいる本</h2>
      </div>

      {currentBook ? (
        <div className="mb-4">
          <div className="flex gap-4 mb-4">
            {currentBook.thumbnail && (
              <img
                src={currentBook.thumbnail}
                alt={currentBook.title}
                className="w-20 h-30 object-cover rounded"
              />
            )}
            <div>
              <h3 className="font-bold text-lg dark:text-white">{currentBook.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{currentBook.author}</p>
            </div>
          </div>

          {!isReading && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                メモ（オプション）
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="例: 第3章、クライマックス、など"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              />
            </div>
          )}

          {isReading && (
            <div className="mb-4 p-4 bg-blue-50 rounded-lg dark:bg-blue-900">
              <p className="text-sm text-gray-600 dark:text-gray-300">読書時間</p>
              <p className="text-2xl font-mono font-bold dark:text-white">{formatTime(elapsedTime)}</p>
            </div>
          )}

          <div className="flex gap-2">
            {!isReading ? (
              <button
                onClick={handleStart}
                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
              >
                <Play size={20} />
                読書開始
              </button>
            ) : (
              <button
                onClick={handleStop}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
              >
                <Square size={20} />
                停止
              </button>
            )}
          </div>
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-400">上の検索から本を選択してください</p>
      )}
    </div>
  );
}
