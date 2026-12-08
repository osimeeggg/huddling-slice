import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// 서버(서버 액션 · 서버 컴포넌트)에서 쓰는 Supabase 연결.
// 주소와 키는 .env.local 에서만 읽는다.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // 서버 컴포넌트에서는 쿠키를 쓸 수 없다. 로그인 유지는 proxy.ts 가 맡는다.
          }
        },
      },
    },
  );
}
