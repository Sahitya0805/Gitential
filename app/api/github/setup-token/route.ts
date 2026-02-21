import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
    try {
        const { token } = await req.json();

        if (!token || typeof token !== "string") {
            return NextResponse.json({ error: "Invalid token" }, { status: 400 });
        }

        // 1. Validate the token against GitHub
        const validationRes = await fetch("https://api.github.com/user", {
            headers: {
                Authorization: `Bearer ${token.trim()}`,
                Accept: "application/vnd.github.v3+json",
                "User-Agent": "Gitential-App",
            }
        });

        if (!validationRes.ok) {
            return NextResponse.json({ error: "Invalid or expired GitHub token" }, { status: 401 });
        }

        // 2. Write to .env.local
        // In a real production environment, you'd use a database or secret manager.
        // For local development, writing to .env.local is the most effective way to trigger a Next.js restart.
        const envPath = path.join(process.cwd(), ".env.local");
        const envContent = `GITHUB_TOKEN=${token.trim()}\n`;

        // Append or overwrite
        fs.writeFileSync(envPath, envContent, { flag: 'w' });

        return NextResponse.json({ success: true, message: "Token saved. Restarting server..." });
    } catch (error) {
        console.error("Token setup error:", error);
        return NextResponse.json({ error: "Internal server error during setup" }, { status: 500 });
    }
}
