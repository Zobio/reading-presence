from pypresence import AioPresence
import time
from typing import Optional
import logging

logger = logging.getLogger(__name__)


import asyncio

class DiscordRPC:
    def __init__(self, client_id: str):
        self.client_id = client_id
        self.rpc: Optional[AioPresence] = None
        self.connected = False
        self.current_book = None
        self.start_time = None

    async def connect(self) -> bool:
        """Discord クライアントに接続 (async)"""
        try:
            self.rpc = AioPresence(self.client_id)
            await self.rpc.connect()
            self.connected = True
            logger.info("Discord RPC connected successfully")
            return True
        except Exception as e:
            logger.error(f"Failed to connect to Discord: {e}")
            self.connected = False
            return False

    async def disconnect(self):
        """Discord から切断 (async)"""
        if self.rpc and self.connected:
            try:
                await self.rpc.close()
                self.connected = False
                logger.info("Discord RPC disconnected")
            except Exception as e:
                logger.error(f"Failed to disconnect from Discord: {e}")

    async def update_presence(self, title: str, author: str, note: Optional[str] = None) -> bool:
        """読書ステータスを更新 (async)"""
        if not self.connected:
            if not await self.connect():
                return False

        try:
            details = f"「{title}」"
            state = author

            if note:
                state = f"{author} - {note}"

            self.start_time = int(time.time())
            self.current_book = {"title": title, "author": author, "note": note}

            await self.rpc.update(
                details=details,
                state=state,
                large_image="book",  # Discord アプリのアセットに登録する画像
                large_text="読書中",
                start=self.start_time
            )
            logger.info(f"Updated presence: {title} by {author}")
            return True
        except Exception as e:
            logger.error(f"Failed to update presence: {e}")
            return False

    async def clear_presence(self) -> bool:
        """読書ステータスをクリア (async)"""
        if not self.connected:
            return True

        try:
            await self.rpc.clear()
            self.current_book = None
            self.start_time = None
            logger.info("Cleared presence")
            return True
        except Exception as e:
            logger.error(f"Failed to clear presence: {e}")
            return False

    def get_current_status(self) -> dict:
        """現在のステータスを取得"""
        if self.current_book and self.start_time:
            elapsed = int(time.time()) - self.start_time
            return {
                "active": True,
                "book": self.current_book,
                "elapsed_seconds": elapsed
            }
        return {"active": False, "book": None, "elapsed_seconds": 0}
