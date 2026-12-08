import { signUp } from "@/app/auth/actions";
import { AuthForm } from "@/app/auth/auth-form";

export default function SignUpPage() {
  return (
    <AuthForm
      title="운영자 가입"
      submitLabel="가입"
      action={signUp}
      switchText="이미 계정이 있나요?"
      switchHref="/login"
      switchLabel="로그인"
    />
  );
}
