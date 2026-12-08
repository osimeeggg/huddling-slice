import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export type Group = {
  id: string;
  name: string;
};

// 로그인한 운영자의 모임을 가져온다. 없으면 null.
// 권한 규칙(RLS) 때문에 자기 모임만 읽힌다.
export async function getMyGroup(): Promise<Group | null> {
  // 만든 직후 바로 보여야 하므로 캐시하지 않고 요청마다 읽는다
  await connection();

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("groups")
    .select("id, name")
    .maybeSingle();

  if (error) {
    throw new Error(`모임을 불러오지 못했어요: ${error.message}`);
  }

  return data;
}
