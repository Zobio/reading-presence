# 📚 Reading Presence

Discord Rich Presence を使って、今読んでいる本をリアルタイムで表示するアプリケーション。

## 機能

- Google Books API で本を検索
- Discord に現在読んでいる本を表示
- 読書時間を自動計測
- オプションでメモを追加可能

## 技術スタック

### バックエンド
- FastAPI (Python)
- pypresence (Discord RPC)
- Google Books API

### フロントエンド
- React + TypeScript
- Vite
- Tailwind CSS
- Axios

## セットアップ

### 前提条件
- Python 3.8以上
- Node.js 18以上
- Discord アプリケーション（起動中）

### 1. Discord アプリケーションを作成

1. [Discord Developer Portal](https://discord.com/developers/applications) にアクセス
2. "New Application" をクリック
3. アプリ名を入力（例: "Reading Presence"）
4. "Application ID" (Client ID) をコピー

### 2. バックエンドのセットアップ

```bash
cd backend

# 仮想環境を作成
python -m venv venv
source venv/bin/activate  # macOS/Linux
# または venv\Scripts\activate (Windows)

# 依存関係をインストール
pip install -r requirements.txt

# 環境変数を設定
cp .env.example .env
# .env ファイルを編集して DISCORD_CLIENT_ID を設定

# サーバーを起動
python main.py
```

バックエンドは `http://localhost:8000` で起動します。

### 3. フロントエンドのセットアップ

```bash
cd frontend

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

フロントエンドは `http://localhost:5173` で起動します。

## 使い方

1. Discord クライアントを起動
2. バックエンドとフロントエンドを起動
3. ブラウザで `http://localhost:5173` を開く
4. 本のタイトルを検索
5. 読みたい本を選択
6. 「読書開始」ボタンをクリック
7. Discord のプロフィールに読書中の本が表示されます

## Discord での表示

```
📖 読書中
「人間失格」
太宰治
読書時間: 00:23:15
```

## トラブルシューティング

### Discord RPC に接続できない
- Discord クライアントが起動しているか確認
- Discord Developer Portal でアプリケーションが正しく作成されているか確認
- `.env` ファイルの `DISCORD_CLIENT_ID` が正しいか確認

### 本の検索ができない
- バックエンドが起動しているか確認 (`http://localhost:8000`)
- Google Books API のレート制限に達していないか確認

### フロントエンドとバックエンドが通信できない
- CORS エラーの場合、バックエンドの `main.py` の `allow_origins` を確認

## 今後の機能追加案

- [ ] 読書履歴の記録
- [ ] 読書時間のグラフ表示
- [ ] お気に入りの本の登録
- [ ] ISBN バーコードスキャン対応
- [ ] カスタム画像のアップロード
- [ ] 読書メモ機能

## ライセンス

MIT
