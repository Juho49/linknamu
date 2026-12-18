import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { profile } from "@/data/profile";

// 클릭 수는 계속 바뀌므로 응답을 캐시하지 않고 매 요청마다 DB에서 읽습니다.
export const dynamic = "force-dynamic";

const validIds = new Set(profile.links.map((link) => link.id));

type ClickDoc = { linkId: string; count: number };

// 모든 링크의 현재 클릭 수를 한 번에 돌려줍니다. 예: { "github": 3, "blog": 0 }
export async function GET() {
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
  }

  const docs = await db
    .collection<ClickDoc>("clicks")
    .find({ linkId: { $in: [...validIds] } }, { projection: { _id: 0, linkId: 1, count: 1 } })
    .toArray();

  const counts: Record<string, number> = Object.fromEntries([...validIds].map((id) => [id, 0]));
  for (const doc of docs) counts[doc.linkId] = doc.count;

  return NextResponse.json(counts, { headers: { "Cache-Control": "no-store" } });
}

// 링크 카드를 클릭하면 해당 링크의 클릭 수를 1 올립니다.
export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
  }

  await db.collection("clicks").updateOne(
    { linkId },
    { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
    { upsert: true },
  );

  return new NextResponse(null, { status: 204 });
}
