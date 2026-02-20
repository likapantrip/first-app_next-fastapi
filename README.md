## アプリケーション概要
Next.jsからPython APIを呼び、レスポンス結果をブラウザ画面に表示できるアプリを構築

Health API と Users APIのレスポンス結果をブラウザに表示する

## 目的
フロントエンドをNext.js、バックエンドをPython（FastAPI）に分離したアプリ構成を理解するため

## アプリ構成
```
first-app_next-fastapi/
  ├- backend/
  |  └- app/
  |      ├- api/
  |      |    ├- __init__.py
  |      |    ├- health.py
  |      |    └- users.py
  |      ├- __init__.py
  |      └- main.py
  ├- frontend/
  |    ├- app/
  |    |    ├- health/
  |    |    |    └- page.tsx
  |    |    ├- users/
  |    |    |    └- page.tsx
  |    |    └- page.tsx  
  |    └- .env.local.example # 環境変数の例（.env.localにコピーして使用する）
  └- README.md
```

## 使用技術
- Node.js 20+
- Next.js 14+  
  ※ 実際にプロジェクトで使っているバージョン: 16.1.6
- Python 3.13+
- FastAPI 0.110+

## 環境構築手順
BEサーバーとFEサーバーは別ターミナルで起動すること

### 環境ファイル作成
1. 環境ファイルを作成する
    ```bash
    cp .env.local.example .env.local
    ```
1. .env.localを更新する
    例）NEXT_PUBLIC_API_URL=http://localhost:8000

### BEサーバー起動
1. backendディレクトリへ移動する
    ```bash
    cd first-app_next-fastapi/backend
    ```
1. 仮想環境を作成する
    ```bash
    python3 -m venv venv
    ```
1. 仮想環境をアクティブにする
    ```bash
    source venv/bin/activate
    ```
1. ライブラリをインストールする
    ```bash
    pip install -r requirements.txt
    ```
1. BEサーバーを起動する
    ```bash
    uvicorn app.main:app --reload --port 8000
    ```

### FEサーバー起動
1. frontendディレクトリへ移動する
    ```bash
    cd first-app_next-fastapi/frontend
    ```
1. FEサーバーを起動する
    ```bash
    npm install
    npm run dev
    ```

## 疎通確認
- アクセス確認
  ```bash
  curl http://localhost:8000/api/health/
  # =>{"status":"OK"}%
  ```
- Swagger確認
  ブラウザで[http://localhost:8000/docs](http://localhost:8000/docs)(Swagger)にアクセスし、APIを確認する

## アプリ挙動
[![Image from Gyazo](https://i.gyazo.com/3f32780b37a5b900a476f6bd2d1da25a.gif)](https://gyazo.com/3f32780b37a5b900a476f6bd2d1da25a)
