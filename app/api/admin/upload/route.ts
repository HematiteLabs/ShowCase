import { NextRequest, NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as HandleUploadBody;
    const response = await handleUpload({
      body, request,
      onBeforeGenerateToken: async () => {
        if (!(await isAdminAuthenticated())) throw new Error("Not authorized to upload images.");
        return {
          allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
          maximumSizeInBytes: 8 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {},
    });
    return NextResponse.json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    console.error("Blob upload failed:", error instanceof Error ? error.name : "Unknown error");
    if (/not authorized|unauthorized|forbidden/i.test(message)) {
      return NextResponse.json({ error: "Your account does not have upload permission. Sign in with the verified ADMIN_EMAIL." }, { status: 403 });
    }
    if (/private|public access|access level|access.*public/i.test(message)) {
      return NextResponse.json({ error: "The connected Blob store may be private. Logo images need a PUBLIC Blob store." }, { status: 400 });
    }
    if (/token|oidc|credential|authentication|store.*connect|store.*found/i.test(message)) {
      return NextResponse.json({ error: "Blob authentication failed. Connect a PUBLIC Blob store to this Vercel project and redeploy. OIDC or BLOB_READ_WRITE_TOKEN is supported." }, { status: 503 });
    }
    if (/size|content.type|file.type|mime|image/i.test(message)) {
      return NextResponse.json({ error: "Use a JPG, PNG, WebP or GIF image smaller than 8 MB." }, { status: 400 });
    }
    return NextResponse.json({ error: "Blob upload failed. Check the project's Blob store connection, Vercel logs and upload permissions." }, { status: 500 });
  }
}
