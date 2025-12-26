from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import logging
import os
from dotenv import load_dotenv

from discord_client import DiscordRPC
from books_api import GoogleBooksAPI

# 環境変数読み込み
load_dotenv()

# ロギング設定
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Reading Presence API")

# CORS設定（Reactからのアクセスを許可）
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Viteのデフォルトポート
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Discord RPC クライアント初期化
# TODO: Discord Developer Portalでアプリケーションを作成してClient IDを取得
DISCORD_CLIENT_ID = os.getenv("DISCORD_CLIENT_ID", "YOUR_DISCORD_CLIENT_ID")
discord_rpc = DiscordRPC(DISCORD_CLIENT_ID)

# Google Books API クライアント初期化
GOOGLE_BOOKS_API_KEY = os.getenv("GOOGLE_BOOKS_API_KEY")
books_api = GoogleBooksAPI(GOOGLE_BOOKS_API_KEY)

# リクエストモデル
class SearchQuery(BaseModel):
    query: str
    max_results: int = 10

class StartReadingRequest(BaseModel):
    title: str
    author: str
    note: Optional[str] = None

# エンドポイント
@app.get("/")
async def root():
    return {"message": "Reading Presence API", "version": "1.0.0"}

@app.get("/api/health")
async def health_check():
    """ヘルスチェック"""
    discord_status = "connected" if discord_rpc.connected else "disconnected"
    return {
        "status": "ok",
        "discord": discord_status
    }

@app.post("/api/books/search")
async def search_books(query: SearchQuery):
    """本を検索"""
    if not query.query.strip():
        raise HTTPException(status_code=400, detail="検索クエリが空です")

    books = await books_api.search_books(query.query, query.max_results)
    return {"books": books, "count": len(books)}

@app.get("/api/books/{book_id}")
async def get_book(book_id: str):
    """本の詳細を取得"""
    book = await books_api.get_book_by_id(book_id)
    if not book:
        raise HTTPException(status_code=404, detail="本が見つかりませんでした")
    return book

@app.post("/api/reading/start")
async def start_reading(request: StartReadingRequest):
    """読書を開始"""

    success = await discord_rpc.update_presence(
        title=request.title,
        author=request.author,
        note=request.note
    )

    if not success:
        raise HTTPException(
            status_code=500,
            detail="Discord RPCの更新に失敗しました。Discordが起動しているか確認してください。"
        )

    return {
        "status": "success",
        "message": "読書を開始しました",
        "book": {
            "title": request.title,
            "author": request.author,
            "note": request.note
        }
    }

@app.post("/api/reading/stop")
async def stop_reading():
    """読書を停止"""
    success = await discord_rpc.clear_presence()

    if not success:
        raise HTTPException(status_code=500, detail="Discord RPCのクリアに失敗しました")

    return {"status": "success", "message": "読書を停止しました"}

@app.get("/api/reading/status")
async def get_reading_status():
    """現在の読書ステータスを取得"""
    status = discord_rpc.get_current_status()
    return status

@app.on_event("startup")
async def startup_event():
    """アプリ起動時の処理"""
    logger.info("Starting Reading Presence API...")
    # Discord RPCへの接続を試みる（失敗しても続行）
    await discord_rpc.connect()

@app.on_event("shutdown")
async def shutdown_event():
    """アプリ終了時の処理"""
    logger.info("Shutting down Reading Presence API...")
    await discord_rpc.disconnect()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
