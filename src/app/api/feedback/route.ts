import { NextRequest, NextResponse } from 'next/server';
import { connectToDB } from '@/lib/mongoose';
import Feedback from '@/models/Feedback';
import { getSession } from '@/lib/session';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

export async function POST(req: NextRequest) {
  let who: { role: string; id: string } | null = null;
  for (const r of ['customer', 'seller', 'delivery'] as const) {
    const s = await getSession(r);
    if (s) { who = { role: r, id: s.id }; break; }
  }

  const rate = await checkRateLimit({
    key: `feedback:${who?.id ?? getClientIp(req)}`,
    maxAttempts: 5, windowSeconds: 3600, blockSeconds: 3600,
  });
  if (!rate.allowed) return NextResponse.json({ message: 'Too many submissions. Try again later.' }, { status: 429 });

  const { rating, note } = await req.json();
  const r = Number(rating);
  const text = String(note ?? '').trim();
  if (!Number.isFinite(r) || r < 0 || r > 100) return NextResponse.json({ message: 'Invalid rating.' }, { status: 400 });
  if (text.length < 3) return NextResponse.json({ message: 'Please add a note.' }, { status: 400 });
  if (text.length > 1000) return NextResponse.json({ message: 'Note is too long (max 1000 characters).' }, { status: 400 });

  await connectToDB();
  await Feedback.create({
    rating: Math.round(r),
    label: r < 34 ? 'BAD' : r < 67 ? 'NOT BAD' : 'GOOD',
    note: text,
    userRole: who?.role ?? null,
    userId: who?.id ?? null,
  });
  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function GET() {
  const session = await getSession('admin');
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  await connectToDB();
  return NextResponse.json(await Feedback.find().sort({ createdAt: -1 }).limit(200));
}