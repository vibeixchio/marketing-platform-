import { NextRequest, NextResponse } from "next/server";
import { getUploadUrl } from "@/lib/storage/s3";
import { requireWorkspaceAuth } from "@/lib/auth/middleware";

export async function POST(req: NextRequest) {
  try {
    const { fileName, contentType, workspaceId } = await req.json();

    if (!fileName || !contentType || !workspaceId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const user = await requireWorkspaceAuth(req, workspaceId);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp", "video/mp4"];
    if (!allowedTypes.includes(contentType)) {
      return NextResponse.json(
        { error: "File type not allowed" },
        { status: 400 }
      );
    }

    const key = `${workspaceId}/${Date.now()}-${fileName}`;
    const uploadUrl = await getUploadUrl(key, contentType);

    return NextResponse.json({
      uploadUrl,
      key,
      publicUrl: `${process.env.S3_ENDPOINT}/${process.env.S3_BUCKET}/${key}`,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to generate upload URL" },
      { status: 500 }
    );
  }
}
