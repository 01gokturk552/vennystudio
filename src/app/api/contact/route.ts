import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, company, service_interest, message } = await request.json();

    await sql`
      INSERT INTO contact_inquiries (name, email, phone, company, service_interest, message)
      VALUES (${name}, ${email}, ${phone}, ${company}, ${service_interest}, ${message})
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return NextResponse.json({ error: 'Failed to submit form' }, { status: 500 });
  }
}
