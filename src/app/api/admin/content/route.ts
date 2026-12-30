import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

// GET all content
export async function GET() {
  try {
    const content = await sql`
      SELECT * FROM homepage_content
    `;
    
    const contentMap: Record<string, string> = {};
    (content as Array<{ section: string; key: string; value: string | null }>).forEach((item) => {
      contentMap[`${item.section}_${item.key}`] = item.value || '';
    });

    // Add stats values from statistics table
    const stats = await sql`SELECT * FROM statistics`;
    (stats as Array<{ label: string; value: number }>).forEach((stat) => {
      if (stat.label === 'Etkinlik') contentMap['stats_events'] = stat.value.toString();
      if (stat.label === 'Marka') contentMap['stats_brands'] = stat.value.toString();
      if (stat.label === 'Yıllık Deneyim') contentMap['stats_experience'] = stat.value.toString();
    });

    return NextResponse.json(contentMap);
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json({ error: 'Failed to fetch content' }, { status: 500 });
  }
}

// PUT update content
export async function PUT(request: NextRequest) {
  try {
    const content = await request.json();

    // Update homepage content
    for (const [key, value] of Object.entries(content)) {
      if (key.startsWith('hero_') || key.startsWith('about_') || key.startsWith('contact_')) {
        const [section, contentKey] = key.split('_');
        await sql`
          INSERT INTO homepage_content (section, key, value, updated_at)
          VALUES (${section}, ${contentKey}, ${value}, CURRENT_TIMESTAMP)
          ON CONFLICT (section, key) DO UPDATE SET value = ${value}, updated_at = CURRENT_TIMESTAMP
        `;
      }
    }

    // Update statistics
    if (content.stats_events) {
      await sql`UPDATE statistics SET value = ${parseInt(content.stats_events)} WHERE label = 'Etkinlik'`;
    }
    if (content.stats_brands) {
      await sql`UPDATE statistics SET value = ${parseInt(content.stats_brands)} WHERE label = 'Marka'`;
    }
    if (content.stats_experience) {
      await sql`UPDATE statistics SET value = ${parseInt(content.stats_experience)} WHERE label = 'Yıllık Deneyim'`;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating content:', error);
    return NextResponse.json({ error: 'Failed to update content' }, { status: 500 });
  }
}
