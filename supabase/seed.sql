-- Gaia World catalog + starter achievements.
insert into public.garden_catalog (id, entity_type, name_vi, name_en, sprite_key, sort_order) values
  ('sakura',        'tree',   'Hoa anh đào',   'Sakura',        'tree_sakura', 1),
  ('oak',           'tree',   'Cây sồi',       'Oak',           'tree_oak', 2),
  ('pine',          'tree',   'Cây thông',     'Pine',          'tree_pine', 3),
  ('tropical_palm', 'tree',   'Cây dừa',       'Tropical Palm', 'tree_palm', 4),
  ('golden_flower', 'tree',   'Hoa vàng',      'Golden Flower', 'tree_golden', 5),
  ('autumn_maple',  'tree',   'Phong mùa thu', 'Autumn Maple',  'tree_maple', 6),
  ('mochi_cat',     'animal', 'Mèo Mochi',     'Mochi the Cat', 'pet_cat', 7),
  ('mimi_bunny',    'animal', 'Thỏ Mimi',      'Mimi the Bunny','pet_bunny', 8),
  ('bobo_bear',     'animal', 'Gấu Bobo',      'Bobo the Bear', 'pet_bear', 9),
  ('pipi_duck',     'animal', 'Vịt Pipi',      'Pipi the Duck', 'pet_duck', 10)
on conflict (id) do nothing;

insert into public.achievements (id, name_vi, name_en, description_vi, badge_sprite, xp_reward, criteria) values
  ('first_words',   'Lời đầu tiên',   'First Words',    'Hoàn thành lượt luyện nói đầu tiên.',        'badge_mic',    10, '{"speaking_attempts":1}'),
  ('ten_sentences', 'Mười câu',       'Ten Sentences',  'Luyện nói 10 câu trong một ngày.',          'badge_ten',    10, '{"daily_sentences":10}'),
  ('tone_master',   'Bậc thầy thanh điệu','Tone Master','Đạt 90+ điểm thanh điệu 20 lần.',           'badge_tone',   30, '{"tone_90_count":20}'),
  ('streak_7',      'Một tuần chăm chỉ','7-Day Streak', 'Duy trì chuỗi 7 ngày liên tiếp.',          'badge_fire',   30, '{"streak":7}'),
  ('first_bloom',   'Nở hoa đầu tiên','First Bloom',    'Đưa một cây/thú cưng lên giai đoạn 3.',     'badge_bloom',  20, '{"garden_stage":3}')
on conflict (id) do nothing;
