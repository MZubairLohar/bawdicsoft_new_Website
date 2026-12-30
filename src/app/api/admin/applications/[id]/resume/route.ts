import mongoose from "mongoose";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { requireAdmin } from "@/lib/server/adminAuth";
import JobApplication from "@/models/jobApplication";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await connectDB();
  const application = await JobApplication.findById(id).select("+resume.data");
  if (!application?.resume?.data) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return new NextResponse(new Uint8Array(application.resume.data), {
    headers: {
      "Content-Type": application.resume.contentType,
      // Always downloaded, never opened inside the admin's origin.
      "Content-Disposition": `attachment; filename="${application.resume.filename.replace(/["\\]/g, "_")}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
