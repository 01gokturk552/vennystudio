import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const sql = neon(process.env.DATABASE_URL!);

async function createAdminUser() {
  try {
    console.log('Creating admin users table...');
    
    await sql`
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    console.log('Admin users table created or already exists.');

    // Check if admin exists
    const existingAdmin = await sql`
      SELECT * FROM admin_users WHERE email = 'admin@vennystudio.com'
    `;

    if (existingAdmin.length > 0) {
      console.log('Admin user already exists.');
      return;
    }

    // Create admin user
    const password = 'VennyStudio2024!';
    const passwordHash = await bcrypt.hash(password, 10);

    await sql`
      INSERT INTO admin_users (email, password_hash)
      VALUES ('admin@vennystudio.com', ${passwordHash})
    `;

    console.log('Admin user created successfully!');
    console.log('Email: admin@vennystudio.com');
    console.log('Password: VennyStudio2024!');
    console.log('Please change the password after first login.');
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
}

createAdminUser();
