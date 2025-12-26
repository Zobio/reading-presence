import { useState } from 'react';
import { BookSearch } from './components/BookSearch';
import { ReadingStatus } from './components/ReadingStatus';
import type { Book } from './types';

function App() {
  const [currentBook, setCurrentBook] = useState<Book | null>(null);

  const handleBookSelect = (book: Book) => {
    setCurrentBook(book);
  };

  const handleStartReading = () => {
    console.log('Started reading:', currentBook?.title);
  };

  const handleStopReading = () => {
    console.log('Stopped reading');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 dark:text-white">
            📚 Reading Presence
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discord で今読んでいる本をシェアしよう
          </p>
        </header>

        <div className="grid gap-8">
          <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4 dark:text-white">本を検索</h2>
            <BookSearch onBookSelect={handleBookSelect} />
          </section>

          <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <ReadingStatus
              currentBook={currentBook}
              onStartReading={handleStartReading}
              onStopReading={handleStopReading}
            />
          </section>
        </div>

        <footer className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>FastAPI + React で作られた Discord Rich Presence アプリ</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
