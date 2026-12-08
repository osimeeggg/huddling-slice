import { signIn } from "@/app/auth/actions";
import { AuthForm } from "@/app/auth/auth-form";

export default function LoginPage() {
  return (
    <AuthForm
      title="운영자 로그인"
      submitLabel="로그인"
      action={signIn}
      switchText="처음인가요?"
      switchHref="/signup"
      switchLabel="가입하기"
    />
  );
}
