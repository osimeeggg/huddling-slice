"use client";

import { useActionState } from "react";
import { createGroup } from "./actions";

// 모임이 없을 때 보이는 "모임 만들기" 폼
export function CreateGroupForm() {
  const [state, formAction, pending] = useActionState(createGroup, {});

  return (
    <form action={formAction} className="space-y-3 rounded border p-4">
      <p className="font-semibold">아직 모임이 없어요. 모임을 만들어 주세요.</p>
      <label className="block space-y-1">
        <span className="text-sm">모임 이름</span>
        <input
          name="name"
          placeholder="예: 화요 독서 모임"
          className="w-full rounded border px-3 py-2"
        />
      </label>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-black px-3 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black"
      >
        {pending ? "만드는 중…" : "만들기"}
      </button>
    </form>
  );
}
