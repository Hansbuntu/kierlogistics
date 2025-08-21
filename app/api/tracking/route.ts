import { NextRequest, NextResponse } from 'next/server';
import { getTrackingInfo as getAftershipTracking } from '@/lib/api';
import { saveTrackingInfo, getTrackingInfo } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const trackingNumber = searchParams.get('trackingNumber');
    const carrier = searchParams.get('carrier');

    if (!trackingNumber || !carrier) {
      return NextResponse.json(
        {
          success: false,
          error: 'Tracking number and carrier are required',
        },
        { status: 400 }
      );
    }

    // First try to get from database
    let trackingInfo = await getTrackingInfo(trackingNumber);

    // If not in database or outdated, fetch from Aftership
    if (!trackingInfo || isTrackingOutdated(trackingInfo.lastUpdated)) {
      try {
        trackingInfo = await getAftershipTracking(trackingNumber, carrier);
        await saveTrackingInfo(trackingInfo);
      } catch (aftershipError) {
        console.error('Error fetching from Aftership:', aftershipError);
        
        // Return cached data if available
        if (trackingInfo) {
          return NextResponse.json({
            success: true,
            data: trackingInfo,
            cached: true,
          });
        }
        
        throw aftershipError;
      }
    }

    return NextResponse.json({
      success: true,
      data: trackingInfo,
    });
  } catch (error) {
    console.error('Error fetching tracking info:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch tracking information',
      },
      { status: 500 }
    );
  }
}

function isTrackingOutdated(lastUpdated: Date): boolean {
  const now = new Date();
  const diffInMinutes = (now.getTime() - lastUpdated.getTime()) / (1000 * 60);
  return diffInMinutes > 30; // Consider outdated after 30 minutes
} 