import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();

  return NextResponse.json(
    {
      status: "requested",
      appointment: payload,
      calendarProviderRef: "pending-google-calendar-sync"
    },
    { status: 202 }
  );
}
