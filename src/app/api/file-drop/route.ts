import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface StoredFile {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  dataUrl: string;
  uploadedAt: number;
}

interface RoomBucket {
  createdAt: number;
  files: StoredFile[];
}

const ROOM_TTL_MS = 30 * 60 * 1000; // 30 minutes
const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB
const MAX_FILES_PER_ROOM = 20;

const globalStore = globalThis as unknown as {
  __cctFileDropRooms?: Map<string, RoomBucket>;
};

const rooms: Map<string, RoomBucket> =
  globalStore.__cctFileDropRooms || (globalStore.__cctFileDropRooms = new Map());

function sanitizeRoom(code: string | null): string {
  return (code || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 10);
}

function cleanupExpired() {
  const now = Date.now();
  for (const [key, bucket] of rooms.entries()) {
    if (now - bucket.createdAt > ROOM_TTL_MS) {
      rooms.delete(key);
    }
  }
}

export async function GET(req: NextRequest) {
  cleanupExpired();
  const room = sanitizeRoom(req.nextUrl.searchParams.get("room"));
  if (!room || room.length < 4) {
    return NextResponse.json({ error: "Invalid room code." }, { status: 400 });
  }
  const bucket = rooms.get(room);
  return NextResponse.json({
    room,
    expiresInMinutes: bucket
      ? Math.max(1, Math.round((ROOM_TTL_MS - (Date.now() - bucket.createdAt)) / 60000))
      : 30,
    files: bucket ? bucket.files : [],
  });
}

export async function POST(req: NextRequest) {
  cleanupExpired();
  try {
    const body = (await req.json()) as {
      room?: string;
      name?: string;
      mimeType?: string;
      size?: number;
      dataUrl?: string;
    };
    const room = sanitizeRoom(body.room || "");
    if (!room || room.length < 4) {
      return NextResponse.json({ error: "Invalid room code." }, { status: 400 });
    }
    if (!body.dataUrl || !body.name) {
      return NextResponse.json({ error: "Missing file data." }, { status: 400 });
    }
    const approxBytes = body.size || Math.round((body.dataUrl.length * 3) / 4);
    if (approxBytes > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: "File too large. Max 8 MB allowed per file." },
        { status: 413 }
      );
    }

    let bucket = rooms.get(room);
    if (!bucket) {
      bucket = { createdAt: Date.now(), files: [] };
      rooms.set(room, bucket);
    }
    if (bucket.files.length >= MAX_FILES_PER_ROOM) {
      return NextResponse.json(
        { error: "Room limit reached (20 files). Clear the room to continue." },
        { status: 429 }
      );
    }

    const stored: StoredFile = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: String(body.name).slice(0, 120),
      mimeType: String(body.mimeType || "application/octet-stream").slice(0, 80),
      size: approxBytes,
      dataUrl: body.dataUrl,
      uploadedAt: Date.now(),
    };
    bucket.files.unshift(stored);

    return NextResponse.json({ ok: true, file: { id: stored.id, name: stored.name, size: stored.size } });
  } catch {
    return NextResponse.json({ error: "Failed to upload file." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  cleanupExpired();
  const room = sanitizeRoom(req.nextUrl.searchParams.get("room"));
  if (!room) {
    return NextResponse.json({ error: "Missing room code." }, { status: 400 });
  }
  rooms.delete(room);
  return NextResponse.json({ ok: true });
}
