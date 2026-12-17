import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type InquiryPayload = {
  typology: string;
  location: string;
  areaSqm: string;
  timeline: string;
  referenceProject?: string;
  services: string[];
  budgetTier: string;
  materials: string[];
  name: string;
  email: string;
  phone?: string;
  notes?: string;
};

export type StoredInquiry = InquiryPayload & {
  id: string;
  atelier: "Milan" | "Paris";
  createdAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "inquiries.json");

async function readStore(): Promise<StoredInquiry[]> {
  try {
    const raw = await readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeStore(items: StoredInquiry[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(items, null, 2), "utf-8");
}

function chooseAtelier(location: string, reference?: string): "Milan" | "Paris" {
  const text = `${location} ${reference ?? ""}`.toLowerCase();
  if (
    text.includes("paris") ||
    text.includes("france") ||
    text.includes("geneva") ||
    text.includes("london") ||
    text.includes("reading-salon") ||
    text.includes("dusk-residence")
  ) {
    return "Paris";
  }
  return "Milan";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryPayload>;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const typology = body.typology?.trim() ?? "";
    const location = body.location?.trim() ?? "";

    if (!name || !email || !typology || !location) {
      return NextResponse.json(
        { error: "Please complete your name, email, residence typology, and location." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const existing = await readStore();
    const seq = String(existing.length + 104).padStart(4, "0");
    const entry: StoredInquiry = {
      id: `DMR-2026-${seq}`,
      typology,
      location,
      areaSqm: body.areaSqm?.trim() || "To be surveyed",
      timeline: body.timeline?.trim() || "3–6 months",
      referenceProject: body.referenceProject?.trim() || undefined,
      services: Array.isArray(body.services) ? body.services : [],
      budgetTier: body.budgetTier?.trim() || "To be discussed",
      materials: Array.isArray(body.materials) ? body.materials : [],
      name,
      email,
      phone: body.phone?.trim() || undefined,
      notes: body.notes?.trim() || undefined,
      atelier: chooseAtelier(location, body.referenceProject),
      createdAt: new Date().toISOString(),
    };

    try {
      await writeStore([entry, ...existing]);
    } catch {
      // Allow graceful completion even on read-only deployment filesystems
    }

    return NextResponse.json({ inquiry: entry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process inquiry payload." },
      { status: 400 }
    );
  }
}
