import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDB } from '@/lib/mongoose';
import Order from '@/models/Order';
import { getSession } from '@/lib/session';
import { advanceFulfillment } from '@/lib/orderLifecycle';
import { createNotification } from '@/lib/notifications';

export async function POST(req: NextRequest) {
  const session = await getSession('seller');
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { orderId } = await req.json();
  if (!mongoose.isValidObjectId(orderId)) return NextResponse.json({ message: 'Invalid order.' }, { status: 400 });

  await connectToDB();
  const order = await Order.findOneAndUpdate(
    {
      _id: orderId,
      fulfillmentMode: 'direct',
      status: 'inprogress',
      claimedBy: { $ne: null },
      pickupConfirmedAt: null,
      'products.seller': new mongoose.Types.ObjectId(session.id),
    },
    { $set: { pickupConfirmedAt: new Date() } },
    { new: true }
  );
  if (!order) return NextResponse.json({ message: 'No driver is waiting to collect this order.' }, { status: 409 });

  await advanceFulfillment(orderId, 'out_for_delivery', { role: 'seller', id: session.id }, 'Seller confirmed the driver collected the order');

  const short = orderId.slice(-6);
  await createNotification({
    userId: order.claimedBy.toString(), role: 'delivery', type: 'pickup_confirmed',
    title: 'Pickup confirmed', message: `The seller confirmed you collected order #${short}. Deliver it to the customer.`, link: '/delivery/dashboard',
  }).catch(() => {});
  await createNotification({
    userId: order.customer.toString(), role: 'customer', type: 'order_in_transit',
    title: 'Your order is on its way', message: `Order #${short} was collected from the seller and is heading to you.`, link: '/customer/dashboard',
  }).catch(() => {});

  return NextResponse.json({ ok: true });
}