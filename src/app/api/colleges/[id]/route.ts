import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  try {
    const college = await prisma.college.findUnique({
      where: { id: resolvedParams.id }
    });

    if (!college) {
      return NextResponse.json({ error: "College not found" }, { status: 404 });
    }

    return NextResponse.json(college);
  } catch (error) {
    console.error("Database connection failed, returning mock data:", error);
    // Fallback to mock data
    const MOCK_COLLEGE = {
      id: "1",
      name: "Indian Institute of Technology Bombay (IIT Bombay)",
      location: "Mumbai, Maharashtra",
      fees: 230000,
      rating: 4.9,
      description: "IIT Bombay is a public technical and research university known for its robust engineering programs and vibrant campus life. It is consistently ranked as one of the top engineering colleges in India.",
      placementPercentage: 96.5,
      avgPackage: "21.8 LPA",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      courses: [
        { name: "B.Tech Computer Science", fees: 230000, duration: "4 Years" },
        { name: "B.Tech Electrical Engineering", fees: 230000, duration: "4 Years" },
        { name: "B.Tech Mechanical Engineering", fees: 230000, duration: "4 Years" }
      ],
      recruiters: ["Google", "Microsoft", "Amazon", "Apple", "Tower Research"],
      reviews: [
        { rating: 5, text: "Amazing campus and unparalleled exposure.", author: "Rahul D." },
        { rating: 4.5, text: "Academics are tough but totally worth it.", author: "Sneha M." }
      ]
    };
    
    return NextResponse.json(MOCK_COLLEGE);
  }
}
