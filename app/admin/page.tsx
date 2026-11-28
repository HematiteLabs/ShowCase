import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SignOutButton } from "@clerk/nextjs";
import { AdminDashboard } from "@/components/admin-dashboard";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await auth();
  if (!session.userId) redirect("/sign-in");
  if (!(await isAdminAuthenticated())) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-[#090b12] px-5 text-[#eef0f4]">
        <section className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#c4a993]">HematiteLabs / Private studio</p>
          <h1 className="text-3xl font-semibold tracking-tight">Access restricted</h1>
          <p className="mt-3 text-sm leading-6 text-white/60">This Clerk account is not an approved administrator. Sign in with the verified email configured in ADMIN_EMAIL.</p>
          <div className="mt-7 flex justify-center gap-5 text-sm">
            <SignOutButton redirectUrl="/"><button className="rounded-lg border border-white/20 px-4 py-2 hover:bg-white/10">Use another account</button></SignOutButton>
            <a className="rounded-lg bg-[#d8b99c] px-4 py-2 font-semibold text-[#17161b]" href="/">Back home</a>
          </div>
        </section>
      </main>
    );
  }
  return <AdminDashboard />;
}
