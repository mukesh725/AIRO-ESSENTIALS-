import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    prescriptions: [],
    security: "Authenticate user and decrypt prescription payloads before returning records."
  });
}
