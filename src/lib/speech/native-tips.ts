import type { WorkspaceId } from "../workspace/workspace";

/**
 * Speaking tips tuned to the learner's first language, for the th / id / ms workspaces.
 *
 *  - Thai has five lexical tones and aspirated stops (พ ท ค) of its own, so aspiration and -n/-ng
 *    come easily; what trips Thai speakers is Mandarin's neutral tone (เสียงเบา, which Thai lacks),
 *    the dip of Tone 3, and the retroflex zh/ch/sh/r vs palatal j/q/x contrast (Thai has neither).
 *  - Indonesian and Malay use no lexical tones and unaspirated p/t/k, so pitch contours and the
 *    aspirated initials need the most work.
 *
 * Each entry replaces the generic tip for an issue key; weight nudges what is shown first.
 */
type Tip = { tip: string; weight?: number };

const TH: Record<string, Tip> = {
  t1: { tip: "เสียง 1 สูงและคงที่ตลอดพยางค์ สูงกว่าเสียงสามัญของไทย ไม่ขึ้นหรือตกตอนท้าย" },
  t2: { tip: "เสียง 2 ขึ้นจากกลางไปสูง คล้ายเสียงจัตวาแต่ไม่ต้องกดลงก่อน" },
  t3: { tip: "เสียง 3 ต้องกดต่ำลงก่อน (ต่ำกว่าเสียงเอก) แล้วค่อยขึ้น ถ้าอยู่หน้าเสียงอื่นให้ต่ำอย่างเดียว", weight: 1 },
  t4: { tip: "เสียง 4 ตกแรงจากสูงลงต่ำ คล้ายเสียงโทแต่สั้นและเด็ดขาดกว่า" },
  t5: { tip: "เสียงเบา (轻声): จีนกลางมี 4 เสียงกับเสียงเบา ส่วนไทยมี 5 เสียงแต่ไม่มีเสียงเบา พูดให้สั้น เบา ไม่เน้น อย่าออกเป็นเสียงสามัญเต็มเสียง", weight: 3 },
  t24: { tip: "ระวังสับสนเสียง 2 (ขึ้น คล้ายจัตวา) กับเสียง 4 (ตกแรง คล้ายโท) อย่าเทียบกับเสียงไทยทีละตัวแบบตายตัว ฟังรูปเสียงขึ้นลงของแต่ละพยางค์" },
  t23: { tip: "เสียง 2 ขึ้นตรงไปเลย ส่วนเสียง 3 ต้องกดต่ำก่อน อย่าออกเป็นเสียงจัตวาทั้งคู่" },
  retroflex: { tip: "zh/ch/sh/r เป็นเสียงม้วนลิ้น: ยกปลายลิ้นขึ้นไปไว้หลังปุ่มเหงือก ภาษาไทยไม่มีเสียงนี้ อย่าออกเป็น จ/ช/ซ/ร", weight: 2 },
  palatal: { tip: "j/q/x ใช้กลางลิ้นแตะเพดานแข็ง ปากยิ้มแบน ไม่ม้วนลิ้น (ต่างจาก zh/ch/sh) x ใกล้ ซ ที่ยิ้ม ส่วน q มีลมพ่น", weight: 1 },
  flat: { tip: "z/c/s ลิ้นแบนอยู่หลังฟันหน้า ไม่ม้วน c ออกเสียง \"ts\" มีลมพ่น ไม่ใช่ ช" },
  aspirated: { tip: "p/t/k/q/ch/c มีลมพ่นเหมือน พ/ท/ค ในภาษาไทย ระวังอย่าเผลอออกเป็น ป/ต/ก", weight: -3 },
  unaspirated: { tip: "b/d/g ไม่มีลมพ่นและไม่ก้อง ใกล้ ป/ต/ก ของไทย ไม่ใช่ บ/ด" },
  u_umlaut: { tip: "ü: วางลิ้นแบบ อี แล้วห่อปากแบบ อู ภาษาไทยไม่มีเสียงนี้" },
  e: { tip: "สระ e ออกเสียงใกล้ เออ ที่ดึงไปด้านหลัง ไม่ใช่ เอ" },
  ng: { tip: "-ng เหมือนตัวสะกด ง ส่วน -n เหมือนตัวสะกด น แยกให้ชัดเหมือนในภาษาไทย", weight: -2 },
  n_final: { tip: "-n เหมือนตัวสะกด น ส่วน -ng เหมือนตัวสะกด ง แยกให้ชัดเหมือนในภาษาไทย", weight: -2 },
};

const ID: Record<string, Tip> = {
  t1: { tip: "Nada 1 tinggi dan datar, seperti menahan nada saat bernyanyi. Jangan turun di akhir seperti intonasi kalimat bahasa Indonesia.", weight: 1 },
  t2: { tip: "Nada 2 naik dari tengah ke atas, seperti nada bertanya \"Hah?\".", weight: 1 },
  t3: { tip: "Nada 3 turun rendah dulu, baru naik. Sebelum nada lain, cukup rendah saja.", weight: 1 },
  t4: { tip: "Nada 4 turun tajam dari tinggi ke rendah, seperti berkata \"Tidak!\" dengan tegas.", weight: 1 },
  t5: { tip: "Nada netral: pendek dan ringan, tanpa tekanan." },
  t24: { tip: "Nada 2 (naik) dan nada 4 (turun tajam) sering tertukar. Bahasa Indonesia tidak memakai nada untuk membedakan arti, jadi latih kontur naik-turun tiap suku kata, bukan intonasi kalimat.", weight: 2 },
  t23: { tip: "Nada 2 langsung naik; nada 3 harus turun rendah dulu sebelum naik.", weight: 1 },
  aspirated: { tip: "p/t/k/q/ch/c beraspirasi: hembuskan udara kuat, sampai kertas di depan mulut bergetar. p/t/k bahasa Indonesia tidak beraspirasi, jadi ini perlu dilatih.", weight: 2 },
  unaspirated: { tip: "b/d/g Mandarin tidak bersuara dan tanpa hembusan: lebih mirip p/t/k bahasa Indonesia daripada b/d/g." },
  retroflex: { tip: "zh/ch/sh/r: tekuk ujung lidah ke belakang gusi atas. Jangan dibaca seperti j/c/sy/r." },
  palatal: { tip: "j/q/x: bagian depan lidah menempel ke langit-langit keras, bibir melebar. x mirip \"sy\" sambil tersenyum, bukan \"ks\"; q dengan hembusan kuat." },
  flat: { tip: "z/c/s: lidah datar di belakang gigi depan. c dibaca \"ts\" dengan hembusan, bukan \"c\" seperti pada \"cari\"." },
  u_umlaut: { tip: "ü: posisi lidah seperti \"i\", lalu bulatkan bibir seperti \"u\"." },
  e: { tip: "Final e dibaca seperti e pepet pada \"emas\", ditarik ke belakang, bukan \"é\"." },
};

const MS: Record<string, Tip> = {
  t1: { tip: "Nada 1 tinggi dan mendatar, seperti menahan not ketika menyanyi. Jangan turunkan di hujung seperti intonasi ayat bahasa Melayu.", weight: 1 },
  t2: { tip: "Nada 2 naik dari tengah ke atas, seperti bertanya \"Hah?\".", weight: 1 },
  t3: { tip: "Nada 3 turun rendah dahulu, kemudian naik. Sebelum nada lain, cukup kekal rendah.", weight: 1 },
  t4: { tip: "Nada 4 jatuh dengan tegas dari tinggi ke rendah, seperti berkata \"Tidak!\" dengan keras.", weight: 1 },
  t5: { tip: "Nada neutral: pendek dan ringan, tanpa tekanan." },
  t24: { tip: "Nada 2 (naik) dan nada 4 (jatuh tajam) sering tertukar. Bahasa Melayu tidak menggunakan nada untuk membezakan makna, jadi latih kontur naik-turun setiap suku kata, bukan intonasi ayat.", weight: 2 },
  t23: { tip: "Nada 2 terus naik; nada 3 mesti turun rendah dahulu sebelum naik.", weight: 1 },
  aspirated: { tip: "p/t/k/q/ch/c beraspirasi: hembus udara dengan kuat sehingga kertas di depan mulut bergetar. p/t/k bahasa Melayu tidak beraspirasi, jadi ini perlu dilatih.", weight: 2 },
  unaspirated: { tip: "b/d/g Mandarin tidak bersuara dan tanpa hembusan: lebih dekat dengan p/t/k bahasa Melayu berbanding b/d/g." },
  retroflex: { tip: "zh/ch/sh/r: lentikkan hujung lidah ke belakang gusi atas. Jangan sebut seperti j/c/sy/r." },
  palatal: { tip: "j/q/x: bahagian depan lidah rapat ke lelangit keras, bibir dileperkan. x seperti \"sy\" sambil senyum, bukan \"ks\"; q dengan hembusan kuat." },
  flat: { tip: "z/c/s: lidah rata di belakang gigi hadapan. c disebut \"ts\" dengan hembusan, bukan \"c\" seperti dalam \"cari\"." },
  u_umlaut: { tip: "ü: letak lidah seperti \"i\", kemudian bundarkan bibir seperti \"u\"." },
  e: { tip: "Final e disebut seperti e pepet dalam \"emas\", ditarik ke belakang, bukan \"é\"." },
};

const NATIVE: Partial<Record<WorkspaceId, Record<string, Tip>>> = { th: TH, id: ID, ms: MS };

/** The tip for an issue key in this workspace, tuned to its first language (null: use the generic tip). */
export function nativeTip(ws: WorkspaceId, key: string): Tip | null {
  return NATIVE[ws]?.[key] ?? null;
}
