import { NextResponse } from "next/server";

export async function GET() {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
        return NextResponse.json({
            status: "unauthenticated",
            message: "No GITHUB_TOKEN found. Rate limit is 60 req/hr.",
            limit: 60
        });
    }

    try {
        const res = await fetch("https://api.github.com/rate_limit", {
            headers: {
                Authorization: `Bearer ${token.trim()}`,
                Accept: "application/vnd.github.v3+json",
                "User-Agent": "Gitential-App",
            }
        });

        if (!res.ok) throw new Error("Invalid token");

        const data = await res.json();
        return NextResponse.json({
            status: "authenticated",
            message: "GITHUB_TOKEN is active. Rate limit is 5000 req/hr.",
            limit: data.resources.core.limit,
            remaining: data.resources.core.remaining,
            reset: data.resources.core.reset
        });
    } catch (error) {
        return NextResponse.json({
            status: "error",
            message: "Invalid or expired GITHUB_TOKEN.",
            limit: 60
        }, { status: 401 });
    }
}
