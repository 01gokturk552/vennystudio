-- Create all tables for Venny Studio CMS

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  image_url TEXT,
  detail_link TEXT,
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Statistics table
CREATE TABLE IF NOT EXISTS statistics (
  id SERIAL PRIMARY KEY,
  label VARCHAR(255) NOT NULL,
  value INTEGER NOT NULL,
  prefix VARCHAR(50),
  suffix VARCHAR(50),
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Partners table
CREATE TABLE IF NOT EXISTS partners (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact inquiries table
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  service_interest VARCHAR(255),
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Homepage content table
CREATE TABLE IF NOT EXISTS homepage_content (
  id SERIAL PRIMARY KEY,
  section VARCHAR(100) NOT NULL,
  key VARCHAR(255) NOT NULL,
  value TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(section, key)
);

-- Insert default services
INSERT INTO services (title, description, icon, order_index) VALUES
('Medya Çözümleri', 'Professional media production, content creation, photography, video production and press communication.', 'media', 1),
('Organizasyon Hizmetleri', 'Corporate events, conferences, summits, ceremonies and special organizations.', 'organization', 2),
('Reklam ve İş Birliği', 'Advertising campaigns, sponsorships, brand partnerships and promotional projects.', 'advertising', 3),
('Marka Danışmanlığı', 'Brand identity, strategic communication and brand development.', 'consulting', 4),
('Dijital Çözümler', 'Website development, digital platforms, social media and digital transformation.', 'digital', 5)
ON CONFLICT DO NOTHING;

-- Insert default statistics
INSERT INTO statistics (label, value, prefix, suffix, order_index) VALUES
('Etkinlik', 100, '', '+', 1),
('Marka', 50, '', '+', 2),
('Yıllık Deneyim', 5, '', '+', 3)
ON CONFLICT DO NOTHING;

-- Insert default homepage content
INSERT INTO homepage_content (section, key, value) VALUES
('hero', 'heading', 'Venny Studio\nArtık Daha Güçlü'),
('hero', 'subtitle', 'Medya, organizasyon ve reklam dünyasında markanızı bir adım öne taşıyoruz.'),
('about', 'heading', 'Venny Studio – Fikirlerin Ötesinde'),
('about', 'description', 'Yaratıcılığı, profesyonelliği ve genç dinamizmi bir araya getiren Venny Studio, medya, organizasyon ve reklam alanlarında markalara ve topluluklara değer katmak için var.'),
('stats', 'heading', 'Rakamlarla Biz'),
('partners', 'heading', 'Birlikte Daha Güçlüyüz'),
('contact', 'heading', 'Birlikte Üretelim'),
('contact', 'subtitle', 'Fikirlerinizi birlikte gerçeğe dönüştürelim.')
ON CONFLICT DO NOTHING;
