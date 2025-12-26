export interface Book {
  id: string;
  title: string;
  author: string;
  authors: string[];
  description: string;
  thumbnail: string;
  publishedDate: string;
  pageCount: number;
}

export interface ReadingStatus {
  active: boolean;
  book: {
    title: string;
    author: string;
    note?: string;
  } | null;
  elapsed_seconds: number;
}

export interface SearchBooksResponse {
  books: Book[];
  count: number;
}

export interface StartReadingRequest {
  title: string;
  author: string;
  note?: string;
}
