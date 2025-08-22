import { NextRequest, NextResponse } from 'next/server';
import { initializeDatabase } from '@/database/connection';
import { CampaignService } from '@/services/CampaignService';
import { CampaignType } from '@/entities/Campaign';

export async function GET(req: NextRequest) {
  try {
    await initializeDatabase();
    
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    const status = searchParams.get('status') as any;
    const type = searchParams.get('type') as CampaignType;

    const campaignService = new CampaignService();
    const campaigns = await campaignService.getCampaigns(
      userId ? parseInt(userId) : undefined,
      status,
      type
    );

    return NextResponse.json({ campaigns });

  } catch (error: any) {
    console.error('Get campaigns error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch campaigns' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await initializeDatabase();
    
    const body = await req.json();
    const { name, description, type, budget, content, settings, userId } = body;

    if (!name || !type || !userId) {
      return NextResponse.json(
        { error: 'Name, type, and userId are required' },
        { status: 400 }
      );
    }

    const campaignService = new CampaignService();
    const campaign = await campaignService.createCampaign({
      name,
      description,
      type,
      budget: budget || 0,
      content,
      settings,
      userId: parseInt(userId),
    });

    return NextResponse.json({
      message: 'Campaign created successfully',
      campaign,
    }, { status: 201 });

  } catch (error: any) {
    console.error('Create campaign error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create campaign' },
      { status: 500 }
    );
  }
}
