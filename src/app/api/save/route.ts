import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_for_development";

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    
    let userId;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const decoded: any = jwt.verify(token, JWT_SECRET);
      userId = decoded.userId;
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const body = await request.json();
    const { action, collegeId, collegeIds } = body;

    if (action === "saveCollege" && collegeId) {
      // Check if already saved
      const existing = await prisma.savedCollege.findFirst({
        where: { userId, collegeId }
      });
      if (!existing) {
        await prisma.savedCollege.create({
          data: { userId, collegeId }
        });
      }
      return NextResponse.json({ message: "College saved" });
    }

    if (action === "saveComparison" && collegeIds && Array.isArray(collegeIds)) {
      await prisma.savedComparison.create({
        data: { userId, collegeIds }
      });
      return NextResponse.json({ message: "Comparison saved" });
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  } catch (error) {
    console.error("Save error:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    
    let userId;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const decoded: any = jwt.verify(token, JWT_SECRET);
      userId = decoded.userId;
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const body = await request.json();
    const { savedId } = body;

    if (savedId) {
      await prisma.savedCollege.deleteMany({
        where: { id: savedId, userId }
      });
      return NextResponse.json({ message: "College removed" });
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json({ error: "Failed to remove" }, { status: 500 });
  }
}
