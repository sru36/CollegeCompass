import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    
    // Attempt to fetch from DB
    const colleges = await prisma.college.findMany({
      where: {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { location: { contains: search, mode: "insensitive" } },
          { topCourse: { contains: search, mode: "insensitive" } },
        ]
      },
      orderBy: { rating: "desc" },
    });

    return NextResponse.json(colleges);
  } catch (error) {
    console.error("Database connection failed, returning mock data:", error);
    // Fallback to mock data if DB fails
    const mockData = [
      {
        id: "1",
        name: "Indian Institute of Technology Bombay (IIT Bombay)",
        location: "Mumbai, Maharashtra",
        fees: 230000,
        rating: 4.9,
        topCourse: "B.Tech Computer Science",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      },
      {
        id: "2",
        name: "Indian Institute of Technology Delhi (IIT Delhi)",
        location: "New Delhi, Delhi",
        fees: 225000,
        rating: 4.8,
        topCourse: "B.Tech Computer Science",
        image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      },
      {
        id: "3",
        name: "National Institute of Technology Trichy (NIT Trichy)",
        location: "Tiruchirappalli, Tamil Nadu",
        fees: 180000,
        rating: 4.5,
        topCourse: "B.Tech Computer Science",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      }
    ];
    return NextResponse.json(mockData);
  }
}
