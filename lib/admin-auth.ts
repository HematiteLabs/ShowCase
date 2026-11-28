import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";

/** All writes are authorized on the server. Support email alone never grants access. */
export async function isAdminAuthenticated(): Promise<boolean> {
  const allowed = (process.env.ADMIN_EMAIL ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
  if (allowed.length === 0) return false;
  const session = await auth();
  if (!session.userId) return false;
  const user = await currentUser();
  if (!user || user.id !== session.userId) return false;
  return user.emailAddresses.some(
    (email) => allowed.includes(email.emailAddress.toLowerCase()) && email.verification?.status === "verified",
  );
}
