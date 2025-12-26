import httpx
from typing import List, Dict, Optional
import logging

logger = logging.getLogger(__name__)

class GoogleBooksAPI:
    BASE_URL = "https://www.googleapis.com/books/v1/volumes"

    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key

    async def search_books(self, query: str, max_results: int = 10) -> List[Dict]:
        """本を検索"""
        params = {
            "q": query,
            "maxResults": max_results,
            #"langRestrict": "ja"  # 日本語の本を優先
        }

        if self.api_key:
            params["key"] = self.api_key

        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(self.BASE_URL, params=params, timeout=10.0)
                response.raise_for_status()
                data = response.json()

                books = []
                for item in data.get("items", []):
                    volume_info = item.get("volumeInfo", {})

                    book = {
                        "id": item.get("id"),
                        "title": volume_info.get("title", "タイトル不明"),
                        "authors": volume_info.get("authors", ["著者不明"]),
                        "author": ", ".join(volume_info.get("authors", ["著者不明"])),
                        "description": volume_info.get("description", ""),
                        "thumbnail": volume_info.get("imageLinks", {}).get("thumbnail", ""),
                        "publishedDate": volume_info.get("publishedDate", ""),
                        "pageCount": volume_info.get("pageCount", 0)
                    }
                    books.append(book)

                logger.info(f"Found {len(books)} books for query: {query}")
                return books

        except httpx.HTTPError as e:
            logger.error(f"HTTP error while searching books: {e}")
            return []
        except Exception as e:
            logger.error(f"Error while searching books: {e}")
            return []

    async def get_book_by_id(self, book_id: str) -> Optional[Dict]:
        """特定の本の詳細を取得"""
        params = {}
        if self.api_key:
            params["key"] = self.api_key

        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(
                    f"{self.BASE_URL}/{book_id}",
                    params=params,
                    timeout=10.0
                )
                response.raise_for_status()
                data = response.json()

                volume_info = data.get("volumeInfo", {})
                return {
                    "id": data.get("id"),
                    "title": volume_info.get("title", "タイトル不明"),
                    "authors": volume_info.get("authors", ["著者不明"]),
                    "author": ", ".join(volume_info.get("authors", ["著者不明"])),
                    "description": volume_info.get("description", ""),
                    "thumbnail": volume_info.get("imageLinks", {}).get("thumbnail", ""),
                    "publishedDate": volume_info.get("publishedDate", ""),
                    "pageCount": volume_info.get("pageCount", 0)
                }

        except httpx.HTTPError as e:
            logger.error(f"HTTP error while getting book: {e}")
            return None
        except Exception as e:
            logger.error(f"Error while getting book: {e}")
            return None
