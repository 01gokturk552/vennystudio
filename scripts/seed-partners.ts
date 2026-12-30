import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const sql = neon(process.env.DATABASE_URL!);

async function seedPartners() {
  try {
    console.log('Seeding partners...');

    const partners = [
      { name: 'Partner 1', logo_url: '', website_url: '' },
      { name: 'Partner 2', logo_url: '', website_url: '' },
      { name: 'Partner 3', logo_url: '', website_url: '' },
      { name: 'Partner 4', logo_url: '', website_url: '' },
      { name: 'Partner 5', logo_url: '', website_url: '' },
      { name: 'Partner 6', logo_url: '', website_url: '' },
    ];

    for (const partner of partners) {
      await sql`
        INSERT INTO partners (name, logo_url, website_url)
        VALUES (${partner.name}, ${partner.logo_url}, ${partner.website_url})
      `;
    }

    console.log('Partners seeded successfully!');
  } catch (error) {
    console.error('Error seeding partners:', error);
    process.exit(1);
  }
}

seedPartners();
