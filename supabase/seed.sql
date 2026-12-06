-- Gaia World catalog + starter achievements.
insert into public.garden_catalog (id, entity_type, name_vi, name_en, sprite_key, sort_order) values
  ('sakura', 'tree', 'Hoa Anh Đào', 'Sakura', 'tree_sakura', 1),
  ('oak', 'tree', 'Cây Sồi', 'Oak', 'tree_oak', 2),
  ('pine', 'tree', 'Cây Thông', 'Pine', 'tree_pine', 3),
  ('tropical_palm', 'tree', 'Cây Dừa Nhiệt Đới', 'Tropical Palm', 'tree_palm', 4),
  ('golden_flower', 'tree', 'Cây Hoa Vàng', 'Golden Flower', 'tree_golden', 5),
  ('autumn_maple', 'tree', 'Phong Lá Đỏ', 'Autumn Maple', 'tree_maple', 6),
  ('mochi_cat', 'animal', 'Mèo Mochi', 'Mochi the Cat', 'pet_cat', 7),
  ('mimi_bunny', 'animal', 'Thỏ Mimi', 'Mimi the Bunny', 'pet_bunny', 8),
  ('bobo_bear', 'animal', 'Gấu Bobo', 'Bobo the Bear', 'pet_bear', 9),
  ('pipi_duck', 'animal', 'Vịt Pipi', 'Pipi the Duck', 'pet_duck', 10),
  ('rose', 'tree', 'Hoa Hồng Nhung', 'Rose', 'flower_rose', 11),
  ('sunflower', 'tree', 'Hoa Hướng Dương', 'Sunflower', 'flower_sunflower', 12),
  ('lily', 'tree', 'Hoa Ly Trắng', 'Lily', 'flower_lily', 13),
  ('cactus', 'tree', 'Xương Rồng Sa Mạc', 'Cactus', 'flower_cactus', 14),
  ('lotus', 'tree', 'Hoa Sen Hồng', 'Lotus', 'flower_lotus', 15),
  ('bamboo', 'tree', 'Trúc Xanh Thanh Nhã', 'Bamboo', 'flower_bamboo', 16),
  ('luna_unicorn', 'animal', 'Kỳ lân Luna', 'Luna the Unicorn', 'pet_unicorn', 17),
  ('milo_dog', 'animal', 'Cún con Milo', 'Milo the Dog', 'pet_dog', 18),
  ('hatde_hamster', 'animal', 'Chuột Hamster Hạt Dẻ', 'Chestnut the Hamster', 'pet_hamster', 19),
  ('bongbong_fish', 'animal', 'Cá vàng Bong Bóng', 'Bubbles the Goldfish', 'pet_fish', 20),
  ('chip_bird', 'animal', 'Chim sẻ Chíp', 'Chip the Sparrow', 'pet_bird', 21),
  ('tihon_mouse', 'animal', 'Chuột nhắt Tí Hon', 'Tiny the Mouse', 'pet_mouse', 22),
  ('gomuc_beaver', 'animal', 'Hải ly Gỗ Mục', 'Driftwood the Beaver', 'pet_beaver', 23),
  ('songnho_otter', 'animal', 'Rái cá Sóng Nhỏ', 'Ripple the Otter', 'pet_otter', 24),
  ('xanh_dolphin', 'animal', 'Cá heo Xanh', 'Blue the Dolphin', 'pet_dolphin', 25),
  ('maytrang_whale', 'animal', 'Cá voi Mây Trắng', 'Cloud the Whale', 'pet_whale', 26),
  ('perry_platypus', 'animal', 'Thú mỏ vịt Perry', 'Perry the Platypus', 'pet_platypus', 27),
  ('leo_sealion', 'animal', 'Sư tử biển Leo', 'Leo the Sea Lion', 'pet_sealion', 28)
on conflict (id) do update set name_vi = excluded.name_vi, name_en = excluded.name_en, sprite_key = excluded.sprite_key, sort_order = excluded.sort_order;

insert into public.achievements (id, name_vi, name_en, description_vi, badge_sprite, xp_reward, criteria) values
  ('first_words',   'Lời đầu tiên',   'First Words',    'Hoàn thành lượt luyện nói đầu tiên.',        'badge_mic',    10, '{"speaking_attempts":1}'),
  ('ten_sentences', 'Mười câu',       'Ten Sentences',  'Luyện nói 10 câu trong một ngày.',          'badge_ten',    10, '{"daily_sentences":10}'),
  ('tone_master',   'Bậc thầy thanh điệu','Tone Master','Đạt 90+ điểm thanh điệu 20 lần.',           'badge_tone',   30, '{"tone_90_count":20}'),
  ('streak_7',      'Một tuần chăm chỉ','7-Day Streak', 'Duy trì chuỗi 7 ngày liên tiếp.',          'badge_fire',   30, '{"streak":7}'),
  ('first_bloom',   'Nở hoa đầu tiên','First Bloom',    'Đưa một cây/thú cưng lên giai đoạn 3.',     'badge_bloom',  20, '{"garden_stage":3}')
on conflict (id) do nothing;
