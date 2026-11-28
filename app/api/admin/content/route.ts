import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { CONTENT_FIELDS, DEFAULT_CONTENT, type SiteContent } from "@/lib/site-copy";

export const dynamic = "force-dynamic";

async function seedMissingContent() {
  await prisma.content.createMany({
    data: Object.entries(DEFAULT_CONTENT).map(([key, value]) => ({ key, value })),
    skipDuplicates: true,
  });
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Sign in to manage website content." }, { status: 401 });
  }

  try {
    await seedMissingContent();
    const rows = await prisma.content.findMany();
    const content: SiteContent = { ...DEFAULT_CONTENT };
    for (const row of rows) {
      if (Object.hasOwn(content, row.key)) content[row.key as keyof SiteContent] = row.value;
    }
    return NextResponse.json({ content }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to load editable website content.", error);
    return NextResponse.json(
      { error: "The database is not ready. Run npm run db:setup, then reload this page." },
      { status: 503 },
    );
  }
}

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Sign in to manage website content." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const values = body?.content;
  if (!values || typeof values !== "object" || Array.isArray(values)) {
    return NextResponse.json({ error: "Website content is required." }, { status: 400 });
  }

  const allowed = new Set(CONTENT_FIELDS.map(({ key }) => key));
  const entries = Object.entries(values) as [keyof SiteContent, unknown][];
  if (!entries.length || entries.some(([key, value]) => !allowed.has(key) || typeof value !== "string" || value.length > (key === "logoUrl" ? 3_000_000 : 10_000))) {
    return NextResponse.json({ error: "One or more fields are invalid or too long." }, { status: 400 });
  }

  const email = values.contactEmail;
  if (email !== undefined && (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return NextResponse.json({ error: "Enter a valid contact email address." }, { status: 400 });
  }

  const urlFields = ["logoUrl", "socialGitHub", "socialInstagram", "socialFacebook", "socialX"] as const;
  const imageDataUrlPattern = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/;
  for (const key of urlFields) {
    const value = values[key];
    if (typeof value !== "string" || !value.trim()) continue;
    if (key === "logoUrl" && value.startsWith("data:")) {
      if (value.length > 3_000_000 || !imageDataUrlPattern.test(value)) {
        return NextResponse.json({ error: "Logo uploads must be JPG, PNG, WebP or GIF images within the size limit." }, { status: 400 });
      }
      continue;
    }
    if (value.startsWith("//")) {
      return NextResponse.json({ error: `${key} cannot use a protocol-relative URL.` }, { status: 400 });
    }
    if (!value.startsWith("/") && !/^https:\/\//i.test(value)) {
      return NextResponse.json({ error: `${key} must be a valid HTTPS URL.` }, { status: 400 });
    }
  }

  try {
    await prisma.$transaction(
      entries.map(([key, value]) =>
        prisma.content.upsert({
          where: { key },
          update: { value: value as string },
          create: { key, value: value as string },
        }),
      ),
    );
    return NextResponse.json({ saved: true });
  } catch (error) {
    console.error("Unable to save website content.", error);
    return NextResponse.json({ error: "Could not save the website content. Check the database connection." }, { status: 503 });
  }
}
