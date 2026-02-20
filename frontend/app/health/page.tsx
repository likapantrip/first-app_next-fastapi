import Link from "next/link";

// 型定義
type Health = {
  status: string;
};

// APIのURLを環境変数から取得
const API_URL = process.env.NEXT_PUBLIC_API_URL;

// APIからデータを取得する関数（fetchを使用）
async function getHealthStatus(): Promise<Health> {
  const res = await fetch(`${API_URL}/api/health`, {
    cache: "no-store",
  });
  return res.json();
}

// Next.jsのページコンポーネント
export default async function HealthPage() {
  const healthData = await getHealthStatus();

  return (
    <main>
      <h1>疎通確認</h1>
      <p>ステータスは、{healthData.status}</p>
      <Link href="/users" style={{ marginTop: "16px", display: "block" }}>ユーザー一覧へ</Link>
    </main>
  );
}
