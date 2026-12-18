import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 중 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 캐시합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/** MONGODB_URI가 설정되지 않았으면 null을 반환합니다. */
export async function getDb() {
  if (!uri) return null;
  globalForMongo._mongoClientPromise ??= new MongoClient(uri).connect();
  const client = await globalForMongo._mongoClientPromise;
  return client.db(dbName);
}
