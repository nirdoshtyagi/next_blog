import { NextResponse } from "next/server";
import { syncGitHubDocs } from "@/lib/github/sync";

export async function GET() {
  try {
    const count = await syncGitHubDocs(50);
    return NextResponse.json({
      success: true,
      message: `Synced ${count} files from GitHub Docs`,
      count,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Sync failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST() {
  return GET();
}
