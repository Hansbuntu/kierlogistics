import { NextRequest, NextResponse } from 'next/server';
import { getGoldPrice } from '@/lib/api';

export async function GET(request: NextRequest) {
  try {
    const goldPrice = await getGoldPrice();
    
    return NextResponse.json({
      success: true,
      data: goldPrice,
    });
  } catch (error) {
    console.error('Error fetching gold price:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch gold price',
      },
      { status: 500 }
    );
  }
} 