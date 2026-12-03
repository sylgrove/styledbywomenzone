import { NextResponse } from "next/server";
import { getAdminContext } from "@/lib/admin-auth";

export const runtime = "nodejs";

const maxFileSize = 8 * 1024 * 1024;
const allowedTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

export async function POST(request: Request) {
  const admin = await getAdminContext();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    const folder = form.get("folder");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Choose an image file." }, { status: 400 });
    }

    const extension = allowedTypes.get(file.type);
    if (!extension) {
      return NextResponse.json(
        { error: "Only JPG, PNG and WebP images are supported." },
        { status: 400 },
      );
    }
    if (file.size <= 0 || file.size > maxFileSize) {
      return NextResponse.json({ error: "Images must be smaller than 8 MB." }, { status: 400 });
    }

    const safeFolder = typeof folder === "string" && /^[a-z0-9-]{1,120}$/i.test(folder)
      ? folder.toLowerCase()
      : "draft";
    const path = "posts/" + safeFolder + "/" + crypto.randomUUID() + "." + extension;
    const bytes = await file.arrayBuffer();

    const { error: uploadError } = await admin.supabase.storage
      .from("blog-images")
      .upload(path, bytes, {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Blog image upload failed:", uploadError.message);
      return NextResponse.json({ error: "Image upload failed. Please try again." }, { status: 500 });
    }

    const { data } = admin.supabase.storage.from("blog-images").getPublicUrl(path);
    return NextResponse.json({ path, url: data.publicUrl }, { status: 201 });
  } catch (error) {
    console.error("Blog image upload request failed:", error);
    return NextResponse.json({ error: "Unable to process that image." }, { status: 400 });
  }
}
