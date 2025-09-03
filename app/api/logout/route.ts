import { NextResponse } from "next/server";
export async function POST() {
  const resp = NextResponse.json({ ok: true });
  resp.cookies.set("accessToken", "", { httpOnly: true, path: "/", maxAge: 0 });
  resp.cookies.set("refreshToken", "", { httpOnly: true, path: "/", maxAge: 0 });
  return resp;
}
