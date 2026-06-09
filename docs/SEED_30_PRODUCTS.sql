-- ==========================================
-- SEED 15 ADDITIONAL PRODUCTS (3 per shop)
-- Total: 30 products across 5 shops
-- ==========================================

-- TechVault (+3 — now 6 products)
INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Gaming Mouse X1', '16K DPI optical sensor, 8 programmable buttons, RGB', 2499.00, 5,
  'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop'
FROM shops WHERE name = 'TechVault'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Gaming Mouse X1');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Ultra Tablet Pro', '11" AMOLED, stylus included, 256GB storage', 32999.00, 6,
  'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop'
FROM shops WHERE name = 'TechVault'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Ultra Tablet Pro');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Noise Cancelling Headphones', '40hr battery, memory foam ear cups, foldable', 4999.00, 7,
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
FROM shops WHERE name = 'TechVault'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Noise Cancelling Headphones');

-- StyleHaven (+3 — now 6 products)
INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Leather Biker Jacket', 'Genuine lambskin, asymmetric zip, quilted shoulders', 4999.00, 5,
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'
FROM shops WHERE name = 'StyleHaven'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Leather Biker Jacket');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Formal Oxford Shoes', 'Handcrafted full-grain leather, Goodyear welted', 3499.00, 6,
  'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&h=400&fit=crop'
FROM shops WHERE name = 'StyleHaven'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Formal Oxford Shoes');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Aviator Sunglasses', 'Polarized UV400 lenses, gold metal frame', 1299.00, 7,
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop'
FROM shops WHERE name = 'StyleHaven'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Aviator Sunglasses');

-- PageTurner (+3 — now 6 products)
INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Project Hail Mary', 'Andy Weir — sci-fi thriller, lone astronaut saves humanity', 499.00, 5,
  'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=400&fit=crop'
FROM shops WHERE name = 'PageTurner'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Project Hail Mary');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Premium Sketchbook A4', '160gsm acid-free paper, 80 sheets, lay-flat binding', 549.00, 6,
  'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=400&fit=crop'
FROM shops WHERE name = 'PageTurner'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Premium Sketchbook A4');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'LED Book Light', '3 brightness levels, clip-on, rechargeable, flex neck', 399.00, 7,
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
FROM shops WHERE name = 'PageTurner'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'LED Book Light');

-- NestCraft (+3 — now 6 products)
INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Minimalist Wall Clock', 'Silent sweep mechanism, 30cm, brushed aluminium', 1199.00, 5,
  'https://images.unsplash.com/photo-1508057198894-247b23fe5a2e?w=400&h=400&fit=crop'
FROM shops WHERE name = 'NestCraft'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Minimalist Wall Clock');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Macrame Plant Hanger', 'Handwoven cotton, fits pots up to 25cm, boho style', 649.00, 6,
  'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop'
FROM shops WHERE name = 'NestCraft'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Macrame Plant Hanger');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Ceramic Coffee Mug Set', 'Set of 4, 350ml, microwave safe, matte glaze', 899.00, 7,
  'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop'
FROM shops WHERE name = 'NestCraft'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Ceramic Coffee Mug Set');

-- ActiveEdge (+3 — now 6 products)
INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Speed Jump Rope', 'Adjustable 3m steel cable, ball-bearing handles, tangle-free', 449.00, 5,
  'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400&h=400&fit=crop'
FROM shops WHERE name = 'ActiveEdge'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Speed Jump Rope');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Training Gloves Pro', 'Gel-padded palm, breathable mesh back, wrist wrap', 799.00, 6,
  'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop'
FROM shops WHERE name = 'ActiveEdge'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Training Gloves Pro');

INSERT INTO products (shop_id, name, description, price, shelf_position, image_url)
SELECT id, 'Foam Roller Elite', 'High-density EVA, textured surface, 45cm, includes guide', 1099.00, 7,
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop'
FROM shops WHERE name = 'ActiveEdge'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Foam Roller Elite');

-- ==========================================
-- UPDATE SHELF_POSITIONS to use bottom tier
-- Spread products across all 3 shelf levels
-- ==========================================

-- TechVault: spread across all 3 levels
UPDATE products SET shelf_position = 1 WHERE name = 'Wireless Earbuds Pro';
UPDATE products SET shelf_position = 2 WHERE name = 'Smart Watch Series 5';
UPDATE products SET shelf_position = 3 WHERE name = 'Mechanical Keyboard';
UPDATE products SET shelf_position = 5 WHERE name = 'Gaming Mouse X1';
UPDATE products SET shelf_position = 6 WHERE name = 'Ultra Tablet Pro';
UPDATE products SET shelf_position = 7 WHERE name = 'Noise Cancelling Headphones';

-- StyleHaven: spread across all 3 levels
UPDATE products SET shelf_position = 1 WHERE name = 'Classic Denim Jacket';
UPDATE products SET shelf_position = 2 WHERE name = 'Running Sneakers';
UPDATE products SET shelf_position = 3 WHERE name = 'Linen Shirt';
UPDATE products SET shelf_position = 5 WHERE name = 'Leather Biker Jacket';
UPDATE products SET shelf_position = 6 WHERE name = 'Formal Oxford Shoes';
UPDATE products SET shelf_position = 7 WHERE name = 'Aviator Sunglasses';

-- PageTurner: spread across all 3 levels
UPDATE products SET shelf_position = 1 WHERE name = 'Atomic Habits';
UPDATE products SET shelf_position = 2 WHERE name = 'Leather Journal A5';
UPDATE products SET shelf_position = 3 WHERE name = 'Fountain Pen Set';
UPDATE products SET shelf_position = 5 WHERE name = 'Project Hail Mary';
UPDATE products SET shelf_position = 6 WHERE name = 'Premium Sketchbook A4';
UPDATE products SET shelf_position = 7 WHERE name = 'LED Book Light';

-- NestCraft: spread across all 3 levels
UPDATE products SET shelf_position = 1 WHERE name = 'Ergonomic Desk Chair';
UPDATE products SET shelf_position = 2 WHERE name = 'Bamboo Desk Organiser';
UPDATE products SET shelf_position = 3 WHERE name = 'LED Desk Lamp';
UPDATE products SET shelf_position = 5 WHERE name = 'Minimalist Wall Clock';
UPDATE products SET shelf_position = 6 WHERE name = 'Macrame Plant Hanger';
UPDATE products SET shelf_position = 7 WHERE name = 'Ceramic Coffee Mug Set';

-- ActiveEdge: spread across all 3 levels
UPDATE products SET shelf_position = 1 WHERE name = 'Yoga Mat Premium';
UPDATE products SET shelf_position = 2 WHERE name = 'Resistance Band Set';
UPDATE products SET shelf_position = 3 WHERE name = 'Protein Shaker 750ml';
UPDATE products SET shelf_position = 5 WHERE name = 'Speed Jump Rope';
UPDATE products SET shelf_position = 6 WHERE name = 'Training Gloves Pro';
UPDATE products SET shelf_position = 7 WHERE name = 'Foam Roller Elite';
