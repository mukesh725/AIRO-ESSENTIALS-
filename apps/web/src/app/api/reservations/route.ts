import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();

  return NextResponse.json(
    {
      status: "reserved",
      reservation: payload
    },
    { status: 201 }
  );
}
