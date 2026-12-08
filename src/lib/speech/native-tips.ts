import type { WorkspaceId } from "../workspace/workspace";

/**
 * Speaking tips tuned to the learner's first language, for the th / id / ms / de / it / ru workspaces.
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

/*
 * German: no lexical tones, word stress only; ich/ach-Laut and sch are close to but not the same as
 * x / h / sh; b/d/g vs p/t/k are voiced vs voiceless in German, aspiration in Mandarin.
 * Italian: open syllables, so learners add a schwa after -n/-ng and finals; ci/gi/sci ≠ q/j/x; p/t/k
 * are unaspirated. Russian: lexical stress with vowel reduction (аканье), ж/ш/ч/щ ≠ zh/sh/ch/x.
 */
const DE: Record<string, Tip> = {
  t1: { tip: "Ton 1 bleibt hoch und gerade, wie ein gesungener Ton. Nicht am Ende absinken lassen wie bei einer deutschen Aussage.", weight: 1 },
  t2: { tip: "Ton 2 steigt von der Mitte nach oben, wie ein erstauntes „Hä?“ oder „Ja?“.", weight: 1 },
  t3: { tip: "Ton 3 erst tief hinunter, dann leicht wieder hoch. Vor einem anderen Ton reicht der tiefe Teil.", weight: 1 },
  t4: { tip: "Ton 4 fällt kurz und kräftig von oben nach unten, wie ein entschiedenes „Nein!“.", weight: 1 },
  t5: { tip: "Neutraler Ton (轻声): kurz, leicht und unbetont, ohne eigene Tonhöhe. Nicht wie eine betonte deutsche Silbe sprechen.", weight: 2 },
  t24: { tip: "Ton 2 (steigend) und Ton 4 (fallend) werden oft vertauscht. Im Deutschen trägt nur die Satzmelodie die Tonhöhe; im Chinesischen hat jede Silbe ihre eigene Kontur.", weight: 2 },
  t23: { tip: "Ton 2 steigt direkt; Ton 3 muss zuerst tief absinken, bevor er steigt.", weight: 1 },
  retroflex: { tip: "zh/ch/sh/r: Zungenspitze hinter den Zahndamm zurückbiegen. sh ist dunkler als das deutsche „sch“, r ist kein Zäpfchen-R.", weight: 2 },
  palatal: { tip: "j/q/x: Zungenrücken an den harten Gaumen, Lippen breit wie beim Lächeln. x klingt wie das „ch“ in „ich“, nicht wie „ach“ oder „ks“.", weight: 2 },
  flat: { tip: "z/c/s: Zunge flach hinter den oberen Zähnen. z ist ein unbehauchtes „ds“, c ein behauchtes „ts“ wie in „Zeit“." },
  aspirated: { tip: "p/t/k/q/ch/c mit deutlichem Luftstoß, noch stärker als im Deutschen. Der Unterschied zu b/d/g ist der Hauch, nicht die Stimme.", weight: 1 },
  unaspirated: { tip: "b/d/g sind stimmlos und ohne Hauch, also wie ein weiches p/t/k, nicht wie das stimmhafte deutsche b/d/g.", weight: 1 },
  u_umlaut: { tip: "ü klingt fast wie das deutsche „ü“ in „müde“. Nach j/q/x/y wird es nur „u“ geschrieben." },
  e: { tip: "Das Finale e ist ein ungerundetes, gedehntes „ö“ ohne Lippenrundung, kein deutsches „e“." },
  h: { tip: "h ist rauer als das deutsche h, eher wie das „ch“ in „ach“." },
};
const IT: Record<string, Tip> = {
  t1: { tip: "Il tono 1 è alto e piatto, come una nota tenuta. Non lasciarlo scendere alla fine come nella frase italiana.", weight: 1 },
  t2: { tip: "Il tono 2 sale dal medio all'alto, come un sorpreso «Eh?».", weight: 1 },
  t3: { tip: "Il tono 3 scende prima in basso e poi risale un poco. Davanti a un altro tono basta la parte bassa.", weight: 1 },
  t4: { tip: "Il tono 4 cade netto dall'alto al basso, come un «No!» deciso.", weight: 1 },
  t5: { tip: "Tono neutro: breve e leggero, senza accento. Non dargli il peso di una sillaba accentata italiana.", weight: 1 },
  t24: { tip: "Il tono 2 (sale) e il tono 4 (scende) si confondono spesso. In italiano la melodia appartiene alla frase; in cinese ogni sillaba ha il suo profilo.", weight: 2 },
  t23: { tip: "Il tono 2 sale subito; il tono 3 deve prima scendere in basso, poi salire.", weight: 1 },
  ng: { tip: "Chiudi -n e -ng senza aggiungere una vocale: «wan», non «wanə». -ng resta in fondo alla gola, come in «banca».", weight: 2 },
  n_final: { tip: "-n finale netta, senza vocale d'appoggio dopo: «fan», non «fanə».", weight: 2 },
  retroflex: { tip: "zh/ch/sh/r: piega la punta della lingua all'indietro dietro gli alveoli. sh non è il «sc» di «scena», r non è vibrante.", weight: 2 },
  palatal: { tip: "j/q/x: dorso della lingua contro il palato, labbra distese come in un sorriso. Più avanti di «gi», «ci» e «sci».", weight: 2 },
  flat: { tip: "z/c/s: lingua piatta dietro i denti. z è una «z» sorda come in «pizza» senza soffio; c è «ts» con un soffio d'aria." },
  aspirated: { tip: "p/t/k/q/ch/c con un forte soffio d'aria (un foglio davanti alla bocca deve muoversi). In italiano p/t/k non sono aspirate.", weight: 2 },
  unaspirated: { tip: "b/d/g cinesi sono sorde e senza soffio: più vicine a p/t/c italiane che a b/d/g." },
  u_umlaut: { tip: "ü: lingua come per «i», labbra arrotondate come per «u» (come la «u» francese)." },
  e: { tip: "La finale e è una vocale centrale, simile a una «e» indistinta tirata indietro, non la «e» italiana." },
};
const RU: Record<string, Tip> = {
  t1: { tip: "1-й тон высокий и ровный на всём слоге, как протяжная нота. Не понижайте его в конце, как в русском повествовании.", weight: 1 },
  t2: { tip: "2-й тон поднимается от середины вверх, как в удивлённом «Да?».", weight: 1 },
  t3: { tip: "3-й тон сначала опускается низко, потом слегка поднимается. Перед другим тоном достаточно низкой части.", weight: 1 },
  t4: { tip: "4-й тон резко падает сверху вниз, как решительное «Нет!».", weight: 1 },
  t5: { tip: "Нейтральный тон (轻声): коротко и легко, без собственной высоты. Не переносите сюда русское ударение и аканье: остальные слоги не редуцируйте, каждый звучит полностью и со своим тоном.", weight: 2 },
  t24: { tip: "2-й (восходящий) и 4-й (нисходящий) тоны часто путают. В русском высота голоса принадлежит фразе и ударению; в китайском у каждого слога свой рисунок.", weight: 2 },
  t23: { tip: "2-й тон сразу идёт вверх; 3-й сначала опускается низко и только потом поднимается.", weight: 1 },
  retroflex: { tip: "zh/ch/sh/r: кончик языка загнут назад за альвеолы. zh — не «ж», sh похоже на твёрдое «ш», ch — твёрдое «ч» с придыханием.", weight: 2 },
  palatal: { tip: "j/q/x: спинка языка у твёрдого нёба, губы растянуты в улыбке. x мягче «щ» и не «кс»; q — мягкое «ць» с сильным выдохом.", weight: 2 },
  flat: { tip: "z/c/s: язык плоско за верхними зубами. z — глухое «дз» без выдоха, c — «ц» с придыханием." },
  aspirated: { tip: "p/t/k/q/ch/c произносятся с сильным выдохом (листок бумаги у рта должен колебаться). В русском таких придыхательных нет.", weight: 2 },
  unaspirated: { tip: "b/d/g глухие и без выдоха: ближе к русским п/т/к, чем к звонким б/д/г." },
  u_umlaut: { tip: "ü: язык как для «и», губы округлены как для «у», похоже на «ю» без начального «й»." },
  e: { tip: "Финаль e — средний гласный, ближе к «ы»/«э», оттянутому назад, а не русское «е»." },
};

const NATIVE: Partial<Record<WorkspaceId, Record<string, Tip>>> = { th: TH, id: ID, ms: MS, de: DE, it: IT, ru: RU };

/** The tip for an issue key in this workspace, tuned to its first language (null: use the generic tip). */
export function nativeTip(ws: WorkspaceId, key: string): Tip | null {
  return NATIVE[ws]?.[key] ?? null;
}
