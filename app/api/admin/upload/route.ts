import { NextRequest, NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "Blob storage is not linked. Add BLOB_READ_WRITE_TOKEN or paste an image URL." }, { status: 503 });
  }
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
    console.error("Blob upload failed", error);
    return NextResponse.json({ error: "Upload failed. Check Blob storage and your admin permissions." }, { status: 400 });
  }
}
