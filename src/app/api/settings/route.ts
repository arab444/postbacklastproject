import { NextRequest, NextResponse } from 'next/server';
import { postbackStorage } from '@/lib/postback-storage';

export async function GET() {
  try {
    const settings = postbackStorage.getSettings();
    return NextResponse.json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { postbackUrl } = body;

    if (postbackUrl === undefined) {
      return NextResponse.json(
        { error: 'Missing required field: postbackUrl' },
        { status: 400 }
      );
    }

    postbackStorage.saveSettings({ postbackUrl });

    return NextResponse.json({
      success: true,
      message: 'Settings saved successfully',
      data: { postbackUrl },
    });
  } catch (error) {
    console.error('Error saving settings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
