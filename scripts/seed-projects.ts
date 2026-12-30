import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const sql = neon(process.env.DATABASE_URL!);

async function seedProjects() {
  try {
    console.log('Seeding projects...');

    const projects = [
      {
        title: 'Kurumsal Gala Gecesi',
        slug: 'kurumsal-gala-gecesi',
        category: 'Organizasyon',
        description: 'Lüks bir kurumsal etkinlik tasarımı ve uygulaması.',
        published: true,
      },
      {
        title: 'Marka Kampanyası',
        slug: 'marka-kampanyasi',
        category: 'Reklam',
        description: 'Yenilikçi reklam kampanyası ve stratejik planlama.',
        published: true,
      },
      {
        title: 'Video Prodüksiyon',
        slug: 'video-produksiyon',
        category: 'Medya',
        description: 'Profesyonel video çekimi ve post-prodüksiyon.',
        published: true,
      },
      {
        title: 'Web Sitesi Geliştirme',
        slug: 'web-sitesi-gelistirme',
        category: 'Dijital Projeler',
        description: 'Modern ve responsive web tasarım.',
        published: true,
      },
      {
        title: 'Stratejik İş Birliği',
        slug: 'stratejik-is-birligi',
        category: 'İş Birlikleri',
        description: 'Marka ortaklığı ve iş birliği projeleri.',
        published: true,
      },
      {
        title: 'Festival Organizasyonu',
        slug: 'festival-organizasyonu',
        category: 'Organizasyon',
        description: 'Büyük ölçekli festival organizasyonu.',
        published: true,
      },
    ];

    for (const project of projects) {
      await sql`
        INSERT INTO projects (title, slug, category, description, published)
        VALUES (${project.title}, ${project.slug}, ${project.category}, ${project.description}, ${project.published})
        ON CONFLICT (slug) DO NOTHING
      `;
    }

    console.log('Projects seeded successfully!');
  } catch (error) {
    console.error('Error seeding projects:', error);
    process.exit(1);
  }
}

seedProjects();
