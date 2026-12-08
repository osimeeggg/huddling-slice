"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type FormState = {
  error?: string;
};

// S2. 운영자가 모임을 만든다
export async function createGroup(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();

  if (!name) {
    return { error: "모임 이름을 입력해 주세요." };
  }

  const supabase = await createClient();

  // 서버 액션은 화면과 따로 다시 로그인 확인을 한다
  const { data: claimsData } = await supabase.auth.getClaims();
  if (!claimsData?.claims?.sub) {
    redirect("/login");
  }

  const { data: existing } = await supabase
    .from("groups")
    .select("id")
    .maybeSingle();
  if (existing) {
    return { error: "이미 모임이 있어요. 계정 하나에 모임은 하나만 만들 수 있어요." };
  }

  const { error } = await supabase.from("groups").insert({ name });

  if (error) {
    if (error.code === "23505") {
      // owner_id 가 겹침 = 이미 모임이 있음
      return { error: "이미 모임이 있어요. 계정 하나에 모임은 하나만 만들 수 있어요." };
    }
    return { error: `모임을 만들지 못했어요. (${error.message})` };
  }

  refresh();
  return {};
}
