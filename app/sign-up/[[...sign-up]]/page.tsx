import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[#090b12] px-4 py-12 text-[#f3f0f2]">
      <a href="/" className="mb-8 text-xl font-semibold tracking-tight">HematiteLabs <span className="text-sm font-normal text-white/40">/ Studio</span></a>
      <SignUp routing="path" path="/sign-up" forceRedirectUrl="/admin" signInUrl="/sign-in" />
    </main>
  );
}
