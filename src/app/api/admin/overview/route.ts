import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export async function GET() {
  try {
    const [projectsRows, publishedRows, inquiriesRows, unreadRows, partnersRows, recentInquiries] =
      await Promise.all([
        sql`SELECT count(*)::int AS cnt FROM projects`,
        sql`SELECT count(*)::int AS cnt FROM projects WHERE published = true`,
        sql`SELECT count(*)::int AS cnt FROM contact_inquiries`,
        sql`SELECT count(*)::int AS cnt FROM contact_inquiries WHERE read = false`,
        sql`SELECT count(*)::int AS cnt FROM partners`,
        sql`SELECT id, name, email, service_interest, read, created_at FROM contact_inquiries ORDER BY created_at DESC LIMIT 5`,
      ]);

    return NextResponse.json({
      stats: {
        totalProjects: Number((projectsRows[0] as Record<string, unknown>)?.cnt || 0),
        publishedProjects: Number((publishedRows[0] as Record<string, unknown>)?.cnt || 0),
        totalInquiries: Number((inquiriesRows[0] as Record<string, unknown>)?.cnt || 0),
        unreadInquiries: Number((unreadRows[0] as Record<string, unknown>)?.cnt || 0),
        totalPartners: Number((partnersRows[0] as Record<string, unknown>)?.cnt || 0),
      },
      recentInquiries,
    });
  } catch (error) {
    console.error('Overview API error:', error);
    return NextResponse.json({ error: 'Genel bakış verileri alınamadı.' }, { status: 500 });
  }
}
