import { NextRequest, NextResponse } from 'next/server';
import { initializeDatabase } from '@/database/connection';
import { ContactService } from '@/services/ContactService';

export async function GET(req: NextRequest) {
  try {
    await initializeDatabase();
    
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const search = searchParams.get('search') || undefined;

    const contactService = new ContactService();
    const result = await contactService.getContacts(page, limit, search);

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('Get contacts error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch contacts' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await initializeDatabase();
    
    const body = await req.json();
    const { firstName, lastName, email, phone, company, position, address, city, country, tags, customFields } = body;

    if (!firstName || !lastName || !email) {
      return NextResponse.json(
        { error: 'First name, last name, and email are required' },
        { status: 400 }
      );
    }

    const contactService = new ContactService();
    const contact = await contactService.createContact({
      firstName,
      lastName,
      email,
      phone,
      company,
      position,
      address,
      city,
      country,
      tags,
      customFields,
    });

    return NextResponse.json({
      message: 'Contact created successfully',
      contact,
    }, { status: 201 });

  } catch (error: any) {
    console.error('Create contact error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create contact' },
      { status: 500 }
    );
  }
}
