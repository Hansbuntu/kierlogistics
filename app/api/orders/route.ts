import { NextRequest, NextResponse } from 'next/server';
import { createOrder, getOrderById } from '@/lib/database';
import { createPaymentIntent } from '@/lib/api';
import { Order } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, products, shippingAddress, paymentMethod } = body;

    // Calculate totals
    const subtotal = products.reduce((sum: number, product: any) => sum + product.total, 0);
    const premium = subtotal * 0.02; // 2% premium
    const tax = subtotal * 0.08; // 8% tax
    const shipping = 25; // Fixed shipping cost
    const total = subtotal + premium + tax + shipping;

    // Create order in database
    const orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'> = {
      userId,
      products,
      subtotal,
      premium,
      tax,
      shipping,
      total,
      status: 'pending',
      paymentStatus: 'pending',
      shippingAddress,
    };

    const orderId = await createOrder(orderData);

    // Create Stripe payment intent
    const paymentIntent = await createPaymentIntent(total);

    return NextResponse.json({
      success: true,
      data: {
        orderId,
        paymentIntent,
      },
    });
  } catch (error) {
    console.error('Error creating order:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create order',
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get('orderId');

    if (!orderId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Order ID is required',
        },
        { status: 400 }
      );
    }

    const order = await getOrderById(orderId);

    if (!order) {
      return NextResponse.json(
        {
          success: false,
          error: 'Order not found',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: order,
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch order',
      },
      { status: 500 }
    );
  }
} 