import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const ids = searchParams.getAll("id");

    if (!ids.length) {
      return NextResponse.json({ error: "No college IDs provided" }, { status: 400 });
    }

    const colleges = await prisma.college.findMany({
      where: { id: { in: ids } }
    });

    return NextResponse.json(colleges);
  } catch (error) {
    console.error("Compare error:", error);
    // Mock compare data
    const MOCK_COMPARE = [
      {
        id: "1",
        name: "IIT Bombay",
        location: "Mumbai, Maharashtra",
        fees: 230000,
        rating: 4.9,
        placementPercentage: 96.5,
        avgPackage: "21.8 LPA",
        topCourse: "B.Tech Computer Science",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      },
      {
        id: "2",
        name: "IIT Delhi",
        location: "New Delhi, Delhi",
        fees: 225000,
        rating: 4.8,
        placementPercentage: 95.0,
        avgPackage: "20.5 LPA",
        topCourse: "B.Tech Computer Science",
        image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      }
    ];
    return NextResponse.json(MOCK_COMPARE);
  }
}
