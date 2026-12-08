import type { WorkspaceId } from "../workspace/workspace";

/**
 * Speaking tips tuned to the learner's first language, for the th / id / ms / de / it / ru / ar / es / pt / hi workspaces.
 *
 *  - Thai has five lexical tones and aspirated stops (พ ท ค) of its own, so aspiration and -n/-ng
 *    come easily; what trips Thai speakers is Mandarin's neutral tone (เสียงเบา, which Thai lacks),
 *    the dip of Tone 3, and the retroflex zh/ch/sh/r vs palatal j/q/x contrast (Thai has neither).
 *  - Indonesian and Malay use no lexical tones and unaspirated p/t/k, so pitch contours and the
 *    aspirated initials need the most work.
 *
 *  - Arabic has no /p/ and voices b/d, so aspirated p and devoiced b/d/g need work; stress is not tone.
 *  - Spanish and Portuguese p/t/k are unaspirated (good model for b/d/g, bad for p/t/k); stress is not tone.
 *  - Hindi contrasts aspiration (प/फ) and has retroflex and palatal series, so those come easily;
 *    ü, the e vowel and the tones are what need practice.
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

const AR: Record<string, Tip> = {
  t1: { tip: "النغمة 1 عالية ومستوية طوال المقطع، كأنك تمدّ نغمة في الغناء. لا تُنزلها في آخر الكلمة.", weight: 1 },
  t2: { tip: "النغمة 2 ترتفع من الوسط إلى الأعلى، كأنك تسأل متعجبًا: «هاه؟».", weight: 1 },
  t3: { tip: "النغمة 3 تنخفض إلى الأسفل أولًا ثم ترتفع قليلًا. وقبل نغمة أخرى ابقَ منخفضًا فقط.", weight: 1 },
  t4: { tip: "النغمة 4 تهبط بحدة من الأعلى إلى الأسفل، مثل «لا!» حازمة.", weight: 1 },
  t5: { tip: "النغمة المحايدة (轻声): قصيرة وخفيفة بلا نبر، مثل حرف غير مشدَّد في آخر الكلمة." },
  t24: { tip: "في العربية يغيّر النبر والتنغيم الجملة لا معنى الكلمة؛ أما في الصينية فكل مقطع له نغمته. لا تضع نبرًا قويًا على المقطع، بل تتبع شكل النغمة: 2 صاعدة، 4 هابطة.", weight: 3 },
  t23: { tip: "النغمة 2 ترتفع مباشرة؛ النغمة 3 يجب أن تنخفض أولًا قبل أن ترتفع.", weight: 1 },
  aspirated: { tip: "p/t/k/q/ch/c تُنطق مع دفعة هواء قوية (ضع ورقة أمام فمك لتهتز). العربية ليس فيها صوت p، فلا تنطقها باءً: أغلق الشفتين بلا اهتزاز للأوتار ثم ادفع الهواء.", weight: 3 },
  unaspirated: { tip: "b/d/g غير مجهورة وبلا نفَس: ليست كالباء والدال العربيتين تمامًا، بل أهمس بها، كأنها p/t/k بلا هواء.", weight: 2 },
  retroflex: { tip: "zh/ch/sh/r: اثنِ طرف اللسان إلى الخلف خلف اللثة. sh ليست «ش» العربية تمامًا، والـ r الصينية ليست راءً مكررة بل صوت ناعم بلا ترعيد.", weight: 2 },
  palatal: { tip: "j/q/x: وسط اللسان على الحنك الصلب والشفتان مفرودتان كالابتسامة. x أقرب إلى «ش» مبتسمة، وq مع نفَس قوي." },
  flat: { tip: "z/c/s: اللسان مسطح خلف الأسنان الأمامية. c تُنطق «تس» مع نفَس، وz «دز» خفيفة بلا جهر." },
  u_umlaut: { tip: "ü: ضع لسانك كما في «إي» ثم دوّر شفتيك كما في «أو». هذا الصوت غير موجود في العربية.", weight: 1 },
  e: { tip: "الحرف e يُنطق صوتًا خلفيًا مبهمًا قريبًا من «أَ» المكتومة، وليس «إي»." },
  ng: { tip: "-ng: ارفع مؤخرة اللسان كما في النون قبل الكاف في «منكم»؛ -n: طرف اللسان على اللثة. فرّق بينهما بوضوح." },
  n_final: { tip: "-n: طرف اللسان على اللثة كالنون العربية؛ -ng: مؤخرة اللسان مرتفعة كما في «منكم». فرّق بينهما بوضوح." },
  h: { tip: "h الصينية تُنطق من مؤخرة الفم، أقرب إلى «خ» خفيفة منها إلى «هـ»." },
};

const ES: Record<string, Tip> = {
  t1: { tip: "El tono 1 se mantiene alto y plano toda la sílaba, como sostener una nota cantada. No lo bajes al final como en la entonación del español.", weight: 1 },
  t2: { tip: "El tono 2 sube de medio a alto, como al preguntar «¿eh?».", weight: 1 },
  t3: { tip: "El tono 3 baja primero hasta abajo y luego sube un poco. Delante de otro tono, quédate abajo.", weight: 1 },
  t4: { tip: "El tono 4 cae fuerte y corto de arriba abajo, como un «¡No!» rotundo.", weight: 1 },
  t5: { tip: "Tono neutro (轻声): corto, ligero y sin acento. No le des la fuerza de una sílaba tónica." },
  t24: { tip: "En español el acento marca la sílaba fuerte; en chino cada sílaba tiene su curva de tono. No confundas acento con tono: el 2 sube, el 4 cae.", weight: 3 },
  t23: { tip: "El tono 2 sube directo; el tono 3 tiene que bajar primero antes de subir.", weight: 1 },
  aspirated: { tip: "p/t/k/q/ch/c llevan un fuerte soplo de aire (una hoja delante de la boca debe moverse). La p/t/k españolas no tienen soplo, así que hay que practicarlo.", weight: 3 },
  unaspirated: { tip: "b/d/g no son sonoras ni aspiradas: suenan casi como la p/t/k del español, no como la b/d/g suaves de «haba» o «nada».", weight: 2 },
  retroflex: { tip: "zh/ch/sh/r: curva la punta de la lengua hacia atrás. La ch china no es la ch española, y la r no es vibrante: es un sonido suave sin vibrar.", weight: 2 },
  palatal: { tip: "j/q/x: la parte delantera de la lengua contra el paladar, labios estirados. La j no es la jota española y la x no es «ks»: suena como una «sh» sonriendo.", weight: 2 },
  flat: { tip: "z/c/s: lengua plana detrás de los dientes. c suena como la «ts» de «tsunami» con soplo; la z no es la z española (no es interdental)." },
  u_umlaut: { tip: "ü: pon la lengua como para «i» y redondea los labios como para «u». El español no tiene este sonido.", weight: 1 },
  e: { tip: "La e final es una vocal posterior y neutra, parecida a la «u» del inglés «duh», no la e española." },
  ng: { tip: "-ng: eleva la parte posterior de la lengua, como la n de «tengo»; -n: punta de la lengua en los alvéolos. Mantenlas distintas." },
  n_final: { tip: "-n: punta de la lengua en los alvéolos; -ng: parte posterior de la lengua elevada, como en «tengo». Mantenlas distintas." },
  h: { tip: "La h china se articula al fondo de la boca, como una jota española suave." },
};

const PT: Record<string, Tip> = {
  t1: { tip: "O tom 1 fica alto e reto a sílaba toda, como sustentar uma nota cantada. Não deixe cair no fim como na entonação do português.", weight: 1 },
  t2: { tip: "O tom 2 sobe do médio ao alto, como perguntar “hein?”.", weight: 1 },
  t3: { tip: "O tom 3 desce primeiro até embaixo e depois sobe um pouco. Antes de outro tom, só fique embaixo.", weight: 1 },
  t4: { tip: "O tom 4 cai forte e curto do alto para baixo, como um “Não!” firme.", weight: 1 },
  t5: { tip: "Tom neutro (轻声): curto, leve e sem ênfase. Não dê a força de uma sílaba tônica." },
  t24: { tip: "Em português a sílaba tônica é só mais forte; em chinês cada sílaba tem sua curva de tom. Não confunda acento com tom: o 2 sobe, o 4 cai.", weight: 3 },
  t23: { tip: "O tom 2 sobe direto; o tom 3 precisa descer primeiro antes de subir.", weight: 1 },
  aspirated: { tip: "p/t/k/q/ch/c têm um sopro forte de ar (uma folha na frente da boca deve se mexer). O p/t/k do português não têm sopro, então isso precisa de treino.", weight: 3 },
  unaspirated: { tip: "b/d/g não são sonoros nem aspirados: soam quase como o p/t/k do português, não como b/d/g.", weight: 2 },
  retroflex: { tip: "zh/ch/sh/r: curve a ponta da língua para trás. O sh chinês não é o “ch” de “chá”, e o r não é vibrante: é um som suave, próximo do “r” caipira.", weight: 2 },
  palatal: { tip: "j/q/x: parte da frente da língua no palato duro, lábios estirados. O x não é “ks” nem o “x” de “xícara”: é um “ch” sorrindo, mais leve.", weight: 2 },
  flat: { tip: "z/c/s: língua plana atrás dos dentes. c soa como o “ts” de “tsunami” com sopro; o z não é o z português (não tem vibração)." },
  u_umlaut: { tip: "ü: posicione a língua como para “i” e arredonde os lábios como para “u”. O português não tem esse som.", weight: 1 },
  e: { tip: "O e final é uma vogal posterior e neutra, parecida com o “u” do inglês “duh”, não o e do português." },
  ng: { tip: "-ng: levante a parte de trás da língua, como o n de “manga” sem nasalizar a vogal; -n: ponta da língua nos alvéolos. Feche a consoante, não deixe só a vogal nasal." },
  n_final: { tip: "-n: encoste a ponta da língua nos alvéolos (não vire só vogal nasal como em “bom”); -ng: parte de trás da língua levantada. Mantenha-os distintos.", weight: 1 },
  h: { tip: "O h chinês é feito no fundo da boca, um atrito leve como o “rr” de “carro” no Rio." },
};

const HI: Record<string, Tip> = {
  t1: { tip: "टोन 1 पूरे अक्षर में ऊँचा और सपाट रहता है, जैसे गाते समय स्वर थामे रखना। अंत में नीचे न गिराएँ।", weight: 1 },
  t2: { tip: "टोन 2 मध्य से ऊपर उठता है, जैसे हैरानी से पूछना: \"हैं?\"।", weight: 1 },
  t3: { tip: "टोन 3 पहले नीचे झुकता है, फिर थोड़ा उठता है। किसी दूसरे टोन से पहले बस नीचे ही रहें।", weight: 1 },
  t4: { tip: "टोन 4 ऊँचे से तेज़ी से नीचे गिरता है, जैसे दृढ़ \"नहीं!\"।", weight: 1 },
  t5: { tip: "तटस्थ टोन (轻声): छोटा, हल्का और बिना ज़ोर के।" },
  t24: { tip: "हिन्दी में सुर वाक्य का भाव बदलता है, शब्द का अर्थ नहीं; चीनी में हर अक्षर का अपना टोन होता है। अक्षर पर ज़ोर नहीं, टोन का आकार पकड़ें: 2 उठता है, 4 गिरता है।", weight: 3 },
  t23: { tip: "टोन 2 सीधा ऊपर उठता है; टोन 3 को पहले नीचे जाना ज़रूरी है।", weight: 1 },
  aspirated: { tip: "p/t/k/q/ch/c महाप्राण हैं, जैसे हिन्दी के फ/थ/ख (ph/th/kh)। यह आपके लिए आसान है: बस इन्हें प/त/क न बोलें।", weight: -2 },
  unaspirated: { tip: "b/d/g अघोष और अल्पप्राण हैं: हिन्दी के प/त/क जैसे, ब/द/ग जैसे नहीं। चीनी d = हिन्दी का दंत्य त, t = थ।", weight: 2 },
  retroflex: { tip: "zh/ch/sh/r मूर्धन्य हैं: जीभ की नोक पीछे मोड़ें, कुछ-कुछ ट/ड की जगह से। sh = ष के क़रीब, और r कंपन वाला र नहीं बल्कि नरम, बिना थरथराहट।", weight: 1 },
  palatal: { tip: "j/q/x तालव्य हैं: जीभ का अगला भाग कठोर तालु पर, होंठ फैले। j = हल्का ज, q = छ, x = मुस्कुराते हुए श।", weight: -1 },
  flat: { tip: "z/c/s: जीभ सपाट, सामने के दाँतों के पीछे। c \"त्स\" जैसा हवा के साथ, z अघोष \"द्ज़\"।", weight: 1 },
  u_umlaut: { tip: "ü: जीभ \"ई\" जैसी रखें, फिर होंठ \"ऊ\" जैसे गोल करें। हिन्दी में यह ध्वनि नहीं है।", weight: 2 },
  e: { tip: "अंतिम e पीछे की ओर बोला जाने वाला तटस्थ स्वर है, \"अ\" के क़रीब, \"ए\" नहीं।", weight: 1 },
  ng: { tip: "-ng: जीभ का पिछला भाग उठाएँ, जैसे \"रंग\" का ङ; -n: नोक मसूड़े पर। केवल अनुनासिक स्वर न छोड़ें, व्यंजन पूरा करें।" },
  n_final: { tip: "-n: जीभ की नोक मसूड़े पर (न); -ng: पिछला भाग ऊपर (ङ)। केवल अनुनासिक (ँ) न बनाएँ।" },
  h: { tip: "चीनी h मुँह के पिछले भाग से, \"ख़\" के क़रीब हल्की खरखराहट के साथ, \"ह\" जैसा नहीं।" },
};

const NATIVE: Partial<Record<WorkspaceId, Record<string, Tip>>> = { th: TH, id: ID, ms: MS, de: DE, it: IT, ru: RU, ar: AR, es: ES, pt: PT, hi: HI };

/** The tip for an issue key in this workspace, tuned to its first language (null: use the generic tip). */
export function nativeTip(ws: WorkspaceId, key: string): Tip | null {
  return NATIVE[ws]?.[key] ?? null;
}
