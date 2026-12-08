import { Suspense } from "react";
import { signOut } from "@/app/auth/actions";
import { getCurrentOperator } from "@/lib/auth";
import { getMyGroup } from "@/lib/groups";
import { CreateGroupForm } from "./create-group-form";

export default function AdminPage() {
  return (
    <main className="mx-auto w-full max-w-sm space-y-6 p-6">
      <Suspense fallback={<p className="text-sm">불러오는 중…</p>}>
        <AdminContent />
      </Suspense>
    </main>
  );
}

// 로그인 정보를 읽는 부분만 따로 기다린다 (Cache Components 규칙)
async function AdminContent() {
  const operator = await getCurrentOperator();
  const group = await getMyGroup();

  return (
    <div className="space-y-6">
      {/* S2: 모임이 있으면 맨 위에 모임 이름 */}
      <h1 className="text-xl font-bold">{group ? group.name : "운영자 화면"}</h1>

      {/* S2: 모임이 없으면 만들기 폼 */}
      {!group && <CreateGroupForm />}

      <div className="space-y-3 border-t pt-4 text-sm">
        <p>
          <strong>{operator.email}</strong> 로 로그인됨
        </p>
        <form action={signOut}>
          <button type="submit" className="rounded border px-3 py-2">
            로그아웃
          </button>
        </form>
      </div>
    </div>
  );
}
