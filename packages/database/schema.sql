CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY,
  category VARCHAR(32) NOT NULL CHECK (
    category IN ('Switches', 'Wireless', 'Routers', 'Gateways', 'Accessories')
  ),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products (category);
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products (created_at DESC);
