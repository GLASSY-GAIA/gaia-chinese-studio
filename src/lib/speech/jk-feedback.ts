import { L } from "@/i18n/messages";
import type { WordResult } from "../providers/assessment/types";
import { decompose } from "../lang/ko/hangul";
import { toHiragana, toRomaji } from "../lang/ja/kana";
import type { Issue } from "./feedback";

/**
 * Speaking tips for the Japanese and Korean apps. Azure scores whole words there (no tones), so a
 * word that wasn't clean is checked for the sounds learners most often get wrong in it:
 *
 *   ja  mora timing, pitch accent and the pitch drop, long vowels, っ (sokuon), ら行 (flap), ん
 *   ko  tense / aspirated / plain consonants, 어 vs 오, 으 vs 우, 연음법칙 (linking), ㄹ
 */

const tip = (key: string, weight: number, tipVi: string, tipEn: string, noteVi: string, noteEn: string): Issue => ({
  key,
  weight,
  tip: L(tipVi, tipEn),
  note: L(noteVi, noteEn),
});

export function jaIssues(w: WordResult): Issue[] {
  const reading = toHiragana(w.syllables[0]?.expected || w.text);
  const out: Issue[] = [];
  const q = `"${w.text}"`;
  if (reading.includes("っ"))
    out.push(
      tip(
        "ja_sokuon",
        4,
        "っ (tsu nhỏ) là một nhịp ngắt trọn vẹn: giữ hơi một nhịp trước phụ âm sau (きって = ki-t-te, 3 nhịp, khác きて = 2 nhịp).",
        "っ (small tsu) is a full beat of silence: hold the stop for one mora before the next consonant (きって = ki-t-te, 3 beats; きて has 2).",
        `${q}: giữ nhịp っ.`,
        `${q}: hold the っ beat.`,
      ),
    );
  if (reading.includes("ー") || /aa|ii|uu|ee|ei|oo|ou/.test(toRomaji(reading)))
    out.push(
      tip(
        "ja_long",
        4,
        "Nguyên âm dài kéo đủ 2 nhịp: おばあさん (bà) ≠ おばさん (cô). えい và おう thường đọc thành ē, ō dài.",
        "Long vowels last two full beats: おばあさん (grandmother) ≠ おばさん (aunt). えい and おう are usually a long ē and ō.",
        `${q}: kéo dài nguyên âm.`,
        `${q}: hold the long vowel.`,
      ),
    );
  if (/[らりるれろ]/.test(reading))
    out.push(
      tip(
        "ja_r",
        3,
        "ら行: đầu lưỡi bật nhẹ một lần vào lợi trên, giữa l và d. Không rung lưỡi, không cong lưỡi như r tiếng Anh.",
        "ら行: flick the tongue tip once against the ridge behind your teeth, between l and d. Don't roll it and don't curl it like English r.",
        `${q}: bật lưỡi ら行.`,
        `${q}: one light tongue flick for ら行.`,
      ),
    );
  if (reading.includes("ん"))
    out.push(
      tip(
        "ja_n",
        2,
        "ん là một nhịp riêng: trước b/m/p đọc như m (さんぽ), trước k/g như ng (ぎんこう). Đừng nuốt mất nhịp này.",
        "ん is a beat of its own: like m before b/m/p (さんぽ), like ng before k/g (ぎんこう). Don't swallow the beat.",
        `${q}: ん đủ một nhịp.`,
        `${q}: give ん its own beat.`,
      ),
    );
  out.push(
    tip(
      "ja_mora",
      2,
      "Mỗi mora (nhịp) dài bằng nhau, như gõ đều tay: とうきょう = to-o-kyo-o (4 nhịp). Không nhấn trọng âm như tiếng Anh.",
      "Every mora takes the same time, like tapping a steady beat: とうきょう = to-o-kyo-o (4 beats). Don't stress syllables as in English.",
      `${q}: giữ nhịp đều.`,
      `${q}: keep the beats even.`,
    ),
    tip(
      "ja_pitch",
      3,
      "Tiếng Nhật dùng cao độ (cao/thấp), không dùng trọng âm: はし↘ (đũa) khác はし↗ (cầu). Nghe mẫu và bắt chước chỗ giọng lên xuống.",
      "Japanese uses pitch (high/low), not stress: はし with a fall is 'chopsticks', rising is 'bridge'. Copy where the model voice goes up and down.",
      `${q}: chú ý cao độ.`,
      `${q}: watch the pitch.`,
    ),
    tip(
      "ja_drop",
      2,
      "Sau âm có trọng âm cao độ, giọng rơi xuống và giữ thấp đến hết từ. Đừng nâng giọng lên lại giữa từ.",
      "After the accented mora the pitch drops and stays low to the end of the word. Don't rise again inside the word.",
      `${q}: giữ giọng thấp sau chỗ rơi.`,
      `${q}: stay low after the drop.`,
    ),
  );
  return out;
}

const TENSE = new Set(["ㄲ", "ㄸ", "ㅃ", "ㅆ", "ㅉ"]);
const ASPIRATED = new Set(["ㅋ", "ㅌ", "ㅍ", "ㅊ"]);
const PLAIN = new Set(["ㄱ", "ㄷ", "ㅂ", "ㅈ"]);

export function koIssues(w: WordResult): Issue[] {
  const syl = [...w.text].map(decompose);
  const jamo = syl.filter((x): x is NonNullable<typeof x> => Boolean(x));
  const out: Issue[] = [];
  const q = `"${w.text}"`;
  if (jamo.some((j) => TENSE.has(j.cho)))
    out.push(
      tip(
        "ko_tense",
        4,
        "Phụ âm căng ㄲ ㄸ ㅃ ㅆ ㅉ: siết cổ họng, không bật hơi, giọng hơi cao lên (빨리 ≠ 발리).",
        "Tense ㄲ ㄸ ㅃ ㅆ ㅉ: tighten the throat, no puff of air, pitch slightly higher (빨리 ≠ 발리).",
        `${q}: phụ âm căng, không bật hơi.`,
        `${q}: tense consonant, no air.`,
      ),
    );
  if (jamo.some((j) => ASPIRATED.has(j.cho)))
    out.push(
      tip(
        "ko_aspirated",
        3,
        "Phụ âm bật hơi ㅋ ㅌ ㅍ ㅊ: đẩy một luồng hơi mạnh (đặt tờ giấy trước miệng sẽ rung). 탈 ≠ 달 ≠ 딸.",
        "Aspirated ㅋ ㅌ ㅍ ㅊ: release a strong puff of air (a paper in front of your mouth should move). 탈 ≠ 달 ≠ 딸.",
        `${q}: bật hơi mạnh.`,
        `${q}: strong puff of air.`,
      ),
    );
  if (jamo[0] && PLAIN.has(jamo[0].cho))
    out.push(
      tip(
        "ko_plain",
        3,
        "Phụ âm thường ㄱ ㄷ ㅂ ㅈ đầu từ: nhẹ, hơi có hơi, giọng thấp; giữa hai nguyên âm thì gần g/d/b. Không căng như ㄲ, không bật mạnh như ㅋ.",
        "Plain ㄱ ㄷ ㅂ ㅈ at the start of a word: light, slightly breathy, lower pitch; between vowels they sound like g/d/b. Not tight like ㄲ, not a strong puff like ㅋ.",
        `${q}: phụ âm thường, nhẹ.`,
        `${q}: plain consonant, keep it light.`,
      ),
    );
  if (jamo.some((j) => j.jung === "ㅓ" || j.jung === "ㅗ"))
    out.push(
      tip(
        "ko_eo_o",
        3,
        "어 và 오: 어 mở miệng, môi không tròn (gần ơ/o mở); 오 chu tròn môi (gần ô). 거기 ≠ 고기.",
        "어 vs 오: 어 has an open mouth and unrounded lips (like 'uh'); 오 has tightly rounded lips (like 'oh'). 거기 ≠ 고기.",
        `${q}: phân biệt 어/오.`,
        `${q}: keep 어 and 오 apart.`,
      ),
    );
  if (jamo.some((j) => j.jung === "ㅡ" || j.jung === "ㅜ"))
    out.push(
      tip(
        "ko_eu_u",
        3,
        "으 và 우: 으 kéo môi dẹt sang hai bên (gần ư); 우 chu môi tròn ra trước (gần u). 그 ≠ 구.",
        "으 vs 우: for 으 spread the lips flat (no rounding); for 우 round and push them forward. 그 ≠ 구.",
        `${q}: phân biệt 으/우.`,
        `${q}: keep 으 and 우 apart.`,
      ),
    );
  if (syl.some((j, i) => j && j.jong && j.jong !== "ㅇ" && syl[i + 1]?.cho === "ㅇ"))
    out.push(
      tip(
        "ko_linking",
        4,
        "연음법칙 (nối âm): phụ âm cuối chuyển sang âm tiết sau bắt đầu bằng ㅇ: 음악 → [으막], 한국어 → [한구거].",
        "연음법칙 (linking): a final consonant moves onto a following syllable that starts with ㅇ: 음악 → [으막], 한국어 → [한구거].",
        `${q}: nối phụ âm cuối sang âm sau.`,
        `${q}: link the final consonant forward.`,
      ),
    );
  if (jamo.some((j) => j.cho === "ㄹ" || j.jong === "ㄹ"))
    out.push(
      tip(
        "ko_r",
        2,
        "ㄹ: đầu âm tiết là âm bật nhẹ (gần r tiếng Nhật), cuối âm tiết là l rõ (달, 서울).",
        "ㄹ: at the start of a syllable it's a light flap; at the end it's a clear l (달, 서울).",
        `${q}: ㄹ bật nhẹ / l cuối.`,
        `${q}: ㄹ flap or final l.`,
      ),
    );
  if (!out.length)
    out.push(
      tip(
        "ko_syllable",
        2,
        "Đọc mỗi âm tiết đều nhau, không nhấn trọng âm; nghe mẫu rồi lặp lại cả cụm từ.",
        "Give every syllable even weight, without English-style stress; listen to the model and repeat the whole phrase.",
        `${q}: đọc đều từng âm tiết.`,
        `${q}: even syllables.`,
      ),
    );
  return out;
}
