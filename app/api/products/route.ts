import { NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const products = await getProducts();
    
    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch products',
      },
      { status: 500 }
    );
  }
} 