# Reading Presence - Backend

FastAPI バックエンドサーバー

## セットアップ

### 1. 仮想環境を作成

```bash
python -m venv venv
source venv/bin/activate  # macOS/Linux
# または
venv\Scripts\activate  # Windows
```

### 2. 依存関係をインストール

```bash
pip install -r requirements.txt
```

### 3. Discord アプリケーションを作成

1. [Discord Developer Portal](https://discord.com/developers/applications) にアクセス
2. "New Application" をクリック
3. アプリ名を入力（例: "Reading Presence"）
4. "Application ID" をコピー
5. `.env` ファイルに設定

### 4. 環境変数を設定

```bash
cp .env.example .env
```

`.env` ファイルを編集して `DISCORD_CLIENT_ID` を設定

### 5. サーバーを起動

```bash
python main.py
```

または

```bash
uvicorn main:app --reload
```

サーバーは `http://localhost:8000` で起動します。

## API エンドポイント

- `GET /` - API情報
- `GET /api/health` - ヘルスチェック
- `POST /api/books/search` - 本を検索
- `GET /api/books/{book_id}` - 本の詳細取得
- `POST /api/reading/start` - 読書開始
- `POST /api/reading/stop` - 読書停止
- `GET /api/reading/status` - 現在のステータス

## 注意事項

- Discord クライアントが起動している必要があります
- Discord RPC は初回接続時に許可を求める場合があります
