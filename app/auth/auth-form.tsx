"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthState } from "./actions";

type Props = {
  title: string;
  submitLabel: string;
  action: (prev: AuthState, formData: FormData) => Promise<AuthState>;
  switchText: string;
  switchHref: string;
  switchLabel: string;
};

// 가입 · 로그인이 같이 쓰는 단순한 입력 폼
export function AuthForm({
  title,
  submitLabel,
  action,
  switchText,
  switchHref,
  switchLabel,
}: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <main className="mx-auto w-full max-w-sm space-y-6 p-6">
      <h1 className="text-xl font-bold">{title}</h1>

      <form action={formAction} className="space-y-4">
        <label className="block space-y-1">
          <span className="text-sm">이메일</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="w-full rounded border px-3 py-2"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-sm">비밀번호</span>
          <input
            name="password"
            type="password"
            autoComplete={submitLabel === "가입" ? "new-password" : "current-password"}
            required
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
          className="w-full rounded bg-black px-3 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black"
        >
          {pending ? "처리 중…" : submitLabel}
        </button>
      </form>

      <p className="text-sm">
        {switchText}{" "}
        <Link href={switchHref} className="underline">
          {switchLabel}
        </Link>
      </p>
    </main>
  );
}
