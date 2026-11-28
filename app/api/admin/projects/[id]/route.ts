import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { validateProjectInput } from "@/lib/project-validation";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, context: RouteContext) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Sign in to manage projects." }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const validated = validateProjectInput(body);
  if (!validated.value) return NextResponse.json({ error: validated.error }, { status: 400 });

  try {
    const project = await prisma.project.update({ where: { id }, data: validated.value });
    return NextResponse.json({ project });
  } catch (error) {
    console.error("Unable to update portfolio project.", error);
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return NextResponse.json({ error: "This project no longer exists." }, { status: 404 });
    }
    return NextResponse.json({ error: "Could not update the project. Check the database connection." }, { status: 503 });
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Sign in to manage projects." }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("Unable to delete portfolio project.", error);
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return NextResponse.json({ error: "This project no longer exists." }, { status: 404 });
    }
    return NextResponse.json({ error: "Could not delete the project. Check the database connection." }, { status: 503 });
  }
}
