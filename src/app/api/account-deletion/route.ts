import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDB } from '@/lib/mongoose';
import DeletionRequest from '@/models/DeletionRequest';
import { getSession } from '@/lib/session';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

export async function POST(req: NextRequest) {
  const rate = await checkRateLimit({
    key: `deletion:${getClientIp(req)}`,
    maxAttempts: 5,
    windowSeconds: 3600,
    blockSeconds: 3600,
  });
  if (!rate.allowed) return NextResponse.json({ message: 'Too many requests. Try again later.' }, { status: 429 });

  const { contact, role, reason } = await req.json();
  const c = String(contact ?? '').trim().toLowerCase();
  if (c.length < 5 || c.length > 120) {
    return NextResponse.json({ message: 'Enter the email or phone number on your account.' }, { status: 400 });
  }
  if (!['buyer', 'seller', 'delivery'].includes(role)) {
    return NextResponse.json({ message: 'Choose your account type.' }, { status: 400 });
  }

  await connectToDB();
  const existing = await DeletionRequest.findOne({ contact: c, role, status: 'pending' });
  if (!existing) {
    await DeletionRequest.create({ contact: c, role, reason: String(reason ?? '').slice(0, 500) });
  }

  // The same reply whether or not an account exists, so this form can't be used to probe for accounts.
  return NextResponse.json({
    message: 'Request received. We will contact you to confirm it is you, then delete your account within 30 days.',
  });
}

export async function GET() {
  const session = await getSession('admin');
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  await connectToDB();
  return NextResponse.json(await DeletionRequest.find().sort({ createdAt: -1 }).limit(200));
}

export async function PATCH(req: NextRequest) {
  const session = await getSession('admin');
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  const { id, status } = await req.json();
  if (!mongoose.isValidObjectId(id) || !['completed', 'rejected'].includes(status)) {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }
  await connectToDB();
  await DeletionRequest.findByIdAndUpdate(id, { status, handledAt: new Date() });
  return NextResponse.json({ ok: true });
}