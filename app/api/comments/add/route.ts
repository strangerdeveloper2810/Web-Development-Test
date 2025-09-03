import { NextResponse } from "next/server";
import { cookies } from "next/headers";
export async function POST(req: Request) {
  const { postId, body } = await req.json();
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  if (!accessToken)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const meRes = await fetch("https://dummyjson.com/auth/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  if (!meRes.ok)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const me = await meRes.json();
  const res = await fetch("https://dummyjson.com/comments/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ postId, body, userId: me.id }),
  });
  if (!res.ok) {
    const err = await res.text();
    return NextResponse.json({ error: err }, { status: 400 });
  }
  const created = await res.json();
  return NextResponse.json(created);
}
