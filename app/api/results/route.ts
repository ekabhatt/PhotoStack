// results api route checks the photo set and sends back the stacked photo address or a 400 or 404
// made by yi

import { NextRequest, NextResponse } from "next/server";

// Our one demo photo set (the owl burst in demo-photos/) and its stacked result.
// The stacking itself is simulated: the result was made ahead of time.
const owlPhotos = [
    "IMG_2084.jpg",
    "IMG_2085.jpg",
    "IMG_2086.jpg",
    "IMG_2087.jpg",
    "IMG_2088.jpg",
    "IMG_2089.jpg",
    "IMG_2090.jpg",
    "IMG_2091.jpg",
];
const owlResult = "/sample-result.jpg";

// Same shape as the MP-4 route: read ?first=...&count=... from the URL,
// check it, then send back only the field the page needs.
export async function GET(request: NextRequest) {
    const first = request.nextUrl.searchParams.get("first");
    const count = Number(request.nextUrl.searchParams.get("count"));

    if (!first || count < 2) {
        return NextResponse.json({ error: "Pick at least 2 photos" }, { status: 400 });
    }

    if (!owlPhotos.includes(first)) {
        return NextResponse.json({ error: "Unknown photo set" }, { status: 404 });
    }

    return NextResponse.json({ imageUrl: owlResult });
}
