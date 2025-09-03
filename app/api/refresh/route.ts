import { cookies } from "next/headers";
import { NextResponse } from "next/server";
export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refreshToken")?.value;
  if (!refreshToken)
    return NextResponse.json({ error: "No refresh token" }, { status: 401 });
  const res = await fetch("https://dummyjson.com/auth/refresh", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken, expiresInMins: 60 }),
  });
  if (!res.ok)
    return NextResponse.json({ error: "Refresh failed" }, { status: 401 });
  const data = await res.json();
  const resp = NextResponse.json({ ok: true });
  const secure = true;
  resp.cookies.set("accessToken", data.accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 3600,
  });
  return resp;
}
