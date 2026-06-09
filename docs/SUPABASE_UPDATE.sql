-- ==========================================
-- UPDATE SHOP DESCRIPTIONS — FLASHY MARKETING COPY
-- ==========================================

UPDATE shops SET description = 'Step into the future. Cutting-edge electronics, mind-blowing gadgets, and gear that rewrites the rules of cool.' WHERE name = 'TechVault';
UPDATE shops SET description = 'Where your wardrobe meets its destiny. Runway-inspired fits, premium fabrics, and style that turns sidewalks into catwalks.' WHERE name = 'StyleHaven';
UPDATE shops SET description = 'Feed your brain. Bestsellers, timeless classics, and handcrafted stationery for thinkers, dreamers, and doers.' WHERE name = 'PageTurner';
UPDATE shops SET description = 'Turn four walls into a masterpiece. Artisanal furniture, warm textures, and decor that makes every room feel like home.' WHERE name = 'NestCraft';
UPDATE shops SET description = 'Your sweat has a story. Pro-grade sports gear, precision fitness tools, and everything you need to chase the next PR.' WHERE name = 'ActiveEdge';

-- ==========================================
-- UPDATE PRODUCT IMAGES — REAL PRODUCT PHOTOS
-- ==========================================

-- TechVault
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1590658268037-6bf12f032f4d?w=400&h=400&fit=crop' WHERE name = 'Wireless Earbuds Pro';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop' WHERE name = 'Smart Watch Series 5';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1587829741301-dc70d8c5e581?w=400&h=400&fit=crop' WHERE name = 'Mechanical Keyboard';

-- StyleHaven
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1601935111741-ae98b2b230b0?w=400&h=400&fit=crop' WHERE name = 'Classic Denim Jacket';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' WHERE name = 'Running Sneakers';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop' WHERE name = 'Linen Shirt';

-- PageTurner
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop' WHERE name = 'Atomic Habits';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=400&fit=crop' WHERE name = 'Leather Journal A5';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&h=400&fit=crop' WHERE name = 'Fountain Pen Set';

-- NestCraft
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop' WHERE name = 'Ergonomic Desk Chair';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&h=400&fit=crop' WHERE name = 'Bamboo Desk Organiser';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop' WHERE name = 'LED Desk Lamp';

-- ActiveEdge
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop' WHERE name = 'Yoga Mat Premium';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400&h=400&fit=crop' WHERE name = 'Resistance Band Set';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1579722821273-0ea67b7dde3d?w=400&h=400&fit=crop' WHERE name = 'Protein Shaker 750ml';

-- ==========================================
-- ADD MISSING PRODUCTS (NestCraft + ActiveEdge)
-- Run only if these products are missing
-- ==========================================

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Ergonomic Desk Chair', 'Lumbar support, adjustable armrests, premium mesh back', 12999.00, 1,
  'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop'
FROM shops WHERE name = 'NestCraft'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Ergonomic Desk Chair');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Bamboo Desk Organiser', 'Modular, holds pens cables and notes, sustainable bamboo', 799.00, 2,
  'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&h=400&fit=crop'
FROM shops WHERE name = 'NestCraft'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Bamboo Desk Organiser');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'LED Desk Lamp', 'Touch dimmer, USB charging port, 3 color modes', 1499.00, 3,
  'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop'
FROM shops WHERE name = 'NestCraft'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'LED Desk Lamp');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Yoga Mat Premium', '6mm thick, non-slip surface, carrying strap included', 899.00, 1,
  'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop'
FROM shops WHERE name = 'ActiveEdge'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Yoga Mat Premium');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Resistance Band Set', '5 resistance levels, door anchor, ankle straps included', 599.00, 2,
  'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400&h=400&fit=crop'
FROM shops WHERE name = 'ActiveEdge'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Resistance Band Set');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Protein Shaker 750ml', 'BPA free, leak-proof flip lid, mixing ball included', 349.00, 3,
  'https://images.unsplash.com/photo-1579722821273-0ea67b7dde3d?w=400&h=400&fit=crop'
FROM shops WHERE name = 'ActiveEdge'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Protein Shaker 750ml');
