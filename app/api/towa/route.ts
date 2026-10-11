import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

export const dynamic = "force-dynamic";

const ID_UNICO = new ObjectId("6acafe0d65e13c23ef1eb300");

export async function POST(request: Request) {
  const { a } = await request.json();

  if (typeof a !== "string") {
    return NextResponse.json({ error: "'a' debe ser texto" }, { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db("lpdata");

  const result = await db
    .collection("towa")
    .updateOne({ _id: ID_UNICO }, { $set: { a } }, { upsert: true });

  return NextResponse.json(result);
}


