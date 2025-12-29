import { NextResponse } from 'next/server';
import { postbackStorage } from '@/lib/postback-storage';

export async function GET() {
  try {
    const stats = postbackStorage.getStatistics();
    return NextResponse.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
