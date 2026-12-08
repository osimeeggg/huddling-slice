import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Operator = {
  id: string;
  email: string;
};

// 지금 로그인한 운영자를 가져온다. 로그인하지 않았으면 /login 으로 보낸다.
// proxy.ts 의 검사와 별개로, 데이터 가까이에서 한 번 더 확인한다.
// 로그인 확인은 쿠키와 현재 시각(만료 검사)을 쓰므로, Next.js 가이드대로
// 'use cache: private'(브라우저에만 저장되는 캐시) 안에서 실행한다.
export async function getCurrentOperator(): Promise<Operator> {
  "use cache: private";

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims?.sub) {
    redirect("/login");
  }

  return { id: claims.sub, email: String(claims.email ?? "") };
}
