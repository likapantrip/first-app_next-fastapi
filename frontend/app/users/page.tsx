import Link from "next/link";

// 型定義
type User = {
  id: number;
  name: string;
};

// APIのURLを環境変数から取得
const API_URL = process.env.NEXT_PUBLIC_API_URL;

// APIからデータを取得する関数（fetchを使用）
async function getUsers(): Promise<User[]> {
  const res = await fetch(`${API_URL}/api/users`, {
    cache: "no-store",
  });
  return res.json();
}

// Next.jsのページコンポーネント
export default async function UsersPage() {
  const users = await getUsers();

  return (
    <main>
      <h1>ユーザー一覧</h1>
      {users.map((user) => (
        <p key={user.id}>id: {user.id}, name: {user.name}</p>
      ))}
      <Link href="/health" style={{ marginTop: "16px", display: "block" }}>疎通確認へ</Link>
    </main>
  );
}
