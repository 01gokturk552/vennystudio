import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

// GET all partners
export async function GET() {
  try {
    const partners = await sql`
      SELECT * FROM partners ORDER BY order_index, created_at
    `;
    return NextResponse.json(partners);
  } catch (error) {
    console.error('Error fetching partners:', error);
    return NextResponse.json({ error: 'Failed to fetch partners' }, { status: 500 });
  }
}

// POST create partner
export async function POST(request: NextRequest) {
  try {
    const { name, logo_url, website_url } = await request.json();

    const result = await sql`
      INSERT INTO partners (name, logo_url, website_url)
      VALUES (${name}, ${logo_url}, ${website_url})
      RETURNING *
    `;

    return NextResponse.json(result[0]);
  } catch (error) {
    console.error('Error creating partner:', error);
    return NextResponse.json({ error: 'Failed to create partner' }, { status: 500 });
  }
}
