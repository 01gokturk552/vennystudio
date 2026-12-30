import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

// GET published projects only
export async function GET() {
  try {
    const projects = await sql`
      SELECT * FROM projects 
      WHERE published = true 
      ORDER BY created_at DESC
    `;
    return NextResponse.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}
