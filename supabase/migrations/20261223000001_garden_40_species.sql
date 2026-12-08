-- Gaia Garden grows to 20 plants + 20 companions: 8 new plants, 4 new companions.
insert into public.garden_catalog (id, entity_type, name_vi, name_en, sprite_key, sort_order) values
  ('lantern_persimmon', 'tree', 'Cây hồng lồng đèn', 'Lantern Persimmon Tree', 'tree_persimmon', 29),
  ('moon_magnolia', 'tree', 'Mộc lan ánh trăng', 'Moonlight Magnolia', 'tree_magnolia', 30),
  ('matcha_terrace', 'tree', 'Đồi trà xanh Matcha', 'Matcha Tea Terraces', 'tree_matcha', 31),
  ('starfruit_tree', 'tree', 'Cây khế ngọt sao vàng', 'Starfruit Cloud Tree', 'tree_starfruit', 32),
  ('hydrangea_bush', 'tree', 'Cẩm tú cầu sương mai', 'Hydrangea Rain Bush', 'flower_hydrangea', 33),
  ('weeping_willow', 'tree', 'Liễu rủ bên suối', 'Weeping Willow by the Stream', 'tree_willow', 34),
  ('pomegranate_tree', 'tree', 'Cây lựu đỏ may mắn', 'Pomegranate Fortune Tree', 'tree_pomegranate', 35),
  ('fern_hollow', 'tree', 'Hốc rêu dương xỉ & nấm phát sáng', 'Crystal Dew Fern & Mushroom Hollow', 'flower_fern_hollow', 36),
  ('kitsune_fox', 'animal', 'Tiểu hồ ly chín đuôi', 'Nine-Tailed Kitsune Fox', 'pet_kitsune', 37),
  ('porcelain_crane', 'animal', 'Sếu tiên cổ điển', 'Porcelain Crane', 'pet_crane', 38),
  ('teacup_tortoise', 'animal', 'Rùa con mai ngọc', 'Tea-Cup Tortoise', 'pet_tortoise', 39),
  ('starlight_tanuki', 'animal', 'Chồn lá phép thuật', 'Starlight Tanuki', 'pet_tanuki', 40)
on conflict (id) do update set name_vi = excluded.name_vi, name_en = excluded.name_en, sprite_key = excluded.sprite_key, sort_order = excluded.sort_order;
