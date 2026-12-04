import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json({ imageUrl: "/sample-result.jpg" });
}