"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  error?: string;
};

function readForm(formData: FormData) {
  return {
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  };
}

// 운영자 가입 (D2: 이메일 + 비밀번호, 메일 인증 없음)
export async function signUp(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const { email, password } = readForm(formData);

  if (!email || !password) {
    return { error: "이메일과 비밀번호를 입력해 주세요." };
  }
  if (password.length < 6) {
    return { error: "비밀번호는 6자 이상이어야 해요." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    if (error.code === "user_already_exists" || error.code === "email_exists") {
      return { error: "이미 가입된 이메일이에요." };
    }
    if (error.code === "weak_password") {
      return { error: "비밀번호가 너무 짧거나 쉬워요." };
    }
    return { error: `가입하지 못했어요. (${error.message})` };
  }

  if (!data.session) {
    // Supabase 에서 가입 메일 인증이 켜져 있으면 로그인 상태가 되지 않는다.
    return {
      error:
        "가입 요청은 됐지만 로그인되지 않았어요. Supabase에서 가입 메일 인증(Confirm email)이 꺼져 있는지 확인해 주세요.",
    };
  }

  redirect("/admin");
}

// 운영자 로그인
export async function signIn(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const { email, password } = readForm(formData);

  if (!email || !password) {
    return { error: "이메일과 비밀번호를 입력해 주세요." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.code === "invalid_credentials") {
      return { error: "이메일 또는 비밀번호가 틀렸어요." };
    }
    if (error.code === "email_not_confirmed") {
      return { error: "메일 인증이 끝나지 않은 계정이에요." };
    }
    return { error: `로그인하지 못했어요. (${error.message})` };
  }

  redirect("/admin");
}

// 운영자 로그아웃
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
