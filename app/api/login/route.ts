import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const { username, password } = await req.json();
  const res = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  if (!res.ok) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  const data = await res.json();
  const resp = NextResponse.json({ id: data.id, username: data.username, image: data.image });
  const secure = true;
  resp.cookies.set("accessToken", data.accessToken, { httpOnly: true, sameSite: "lax", secure, path: "/", maxAge: 3600 });
  resp.cookies.set("refreshToken", data.refreshToken, { httpOnly: true, sameSite: "lax", secure, path: "/", maxAge: 7 * 86400 });
  return resp;
}
