import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_SIZE = 5 * 1024 * 1024;

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json({ error: "Invalid file type. Allowed: JPEG, PNG, WebP, GIF" }, { status: 400 });
  }

  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: "File too large (max 5MB)" }, { status: 400 });
  }

  // In production on Vercel, use an external storage service.
  // For local dev, images are served from /public/images/.
  // To enable local uploads, write to process.cwd()/public/images/.
  // For Vercel: integrate Cloudinary, S3, or Vercel Blob.
  return NextResponse.json(
    { error: "Image upload requires external storage (Cloudinary/S3/Vercel Blob). Use a URL in the image field instead." },
    { status: 501 }
  );
}
