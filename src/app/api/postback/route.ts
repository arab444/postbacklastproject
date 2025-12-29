import { NextRequest, NextResponse } from 'next/server';
import { postbackStorage } from '@/lib/postback-storage';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { subid, payout, country, type, ip, time } = body;

    // Validate required fields
    if (!subid || !country || !type || !ip || !time) {
      return NextResponse.json(
        { error: 'Missing required fields: subid, country, type, ip, time' },
        { status: 400 }
      );
    }

    // Validate type
    if (type !== 'lead' && type !== 'click') {
      return NextResponse.json(
        { error: 'Invalid type. Must be "lead" or "click"' },
        { status: 400 }
      );
    }

    // Validate payout (required for leads)
    if (type === 'lead' && payout === undefined) {
      return NextResponse.json(
        { error: 'Payout is required for leads' },
        { status: 400 }
      );
    }

    // Store postback data
    const postback = postbackStorage.addPostback({
      subid,
      payout: payout || 0,
      country,
      type,
      ip,
      time,
    });

    console.log('Postback received:', postback);

    return NextResponse.json({
      success: true,
      message: 'Postback received successfully',
      data: postback,
    });
  } catch (error) {
    console.error('Error processing postback:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const postbacks = postbackStorage.getPostbacks();
    return NextResponse.json({
      success: true,
      data: postbacks,
    });
  } catch (error) {
    console.error('Error fetching postbacks:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    postbackStorage.clearAll();
    return NextResponse.json({
      success: true,
      message: 'All postback data cleared',
    });
  } catch (error) {
    console.error('Error clearing postbacks:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
