import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { validateProjectInput } from "@/lib/project-validation";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Sign in to manage projects." }, { status: 401 });
  }

  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ projects }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to load admin portfolio projects.", error);
    return NextResponse.json(
      { error: "The database is not ready. Run npm run db:setup, then reload this page." },
      { status: 503 },
    );
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Sign in to manage projects." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const validated = validateProjectInput(body);
  if (!validated.value) return NextResponse.json({ error: validated.error }, { status: 400 });

  try {
    const project = await prisma.project.create({ data: validated.value });
    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("Unable to create portfolio project.", error);
    return NextResponse.json({ error: "Could not create the project. Check the database connection." }, { status: 503 });
  }
}
