import { Suspense } from "react";
import { signOut } from "@/app/auth/actions";
import { getCurrentOperator } from "@/lib/auth";

export default function AdminPage() {
  return (
    <main className="mx-auto w-full max-w-sm space-y-6 p-6">
      <h1 className="text-xl font-bold">운영자 화면</h1>
      <Suspense fallback={<p className="text-sm">불러오는 중…</p>}>
        <CurrentOperator />
      </Suspense>
    </main>
  );
}

// 로그인 정보를 읽는 부분만 따로 기다린다 (Cache Components 규칙)
async function CurrentOperator() {
  const operator = await getCurrentOperator();

  return (
    <div className="space-y-4">
      <p>
        <strong>{operator.email}</strong> 로 로그인됨
      </p>
      <form action={signOut}>
        <button type="submit" className="rounded border px-3 py-2">
          로그아웃
        </button>
      </form>
    </div>
  );
}
