import { activeWorkspace, type WorkspaceId } from "@/lib/workspace/workspace";
import deL from "./locales/de.json";
import frL from "./locales/fr.json";
import jaL from "./locales/ja.json";
import idL from "./locales/id.json";
import itL from "./locales/it.json";
import koL from "./locales/ko.json";
import msL from "./locales/ms.json";
import ruL from "./locales/ru.json";
import thL from "./locales/th.json";

/**
 * UI copy for all eleven workspaces: vi, en, ja, ko, fr, th, id, ms, de, it, ru. The language follows the active
 * workspace (switching reloads the page).
 *
 * Two ways to write a string, both typed so neither language can be forgotten:
 *   t("nav.read")                      shared copy from the catalog below (keys are checked)
 *   L("Lưu từ", "Save word")           one-off copy written in place, Vietnamese first
 */
const vi = {
  "brand.tagline": "Nội dung của bạn · Ngôn ngữ của bạn · Thế giới nhỏ của bạn",
  "nav.read": "ĐỌC",
  "nav.read.sub": "Văn bản",
  "nav.video": "VIDEO",
  "nav.video.sub": "Phim & clip",
  "nav.saved": "ĐÃ LƯU",
  "nav.saved.sub": "Kho câu & từ",
  "nav.library": "THƯ VIỆN",
  "nav.library.sub": "Nội dung & Vườn",
  "nav.speaking": "LUYỆN NÓI",
  "nav.speaking.sub": "Ôn tập SRS",
  "nav.collapse": "Thu gọn",
  "nav.expand": "Mở rộng",
  "nav.shortcuts": "Phím tắt",
  "top.voiceReading": "Giọng & Đọc",
  "top.speaking": "Luyện nói",
  "top.streak": "Chuỗi",
  "top.signIn": "Đăng nhập Google",
  "ws.switch": "Đổi không gian học",
  "ws.switching": "Đang chuyển không gian học…",
  "ws.hint": "Mỗi không gian có thư viện, kho đã lưu, lịch ôn và khu vườn riêng.",
  "dict.title": "TỪ ĐIỂN HOA–VIỆT",
  "dict.search": "Tra nhanh: 你好…",
  "dict.searchBtn": "Tra",
  "dict.empty": "Nhấn vào từ tiếng Trung bất kỳ để xem nghĩa, Pinyin và ví dụ",
  "dict.saveWord": "♡ Lưu từ",
  "dict.savedWord": "♥ Đã lưu",
  "dict.chars": "Từng chữ",
  "dict.compounds": "Từ ghép",
  "dict.notFound": "Không tìm thấy trong từ điển.",
  "dict.examples": "CÂU VÍ DỤ TATOEBA",
  "dict.moreExamples": "+ Xem thêm ví dụ",
  "common.close": "Đóng",
  "common.cancel": "Huỷ",
  "common.save": "Lưu",
  "common.delete": "Xoá",
  "common.all": "Tất cả",
  "common.loading": "Đang tải…",
  "yt.loadingTranslationTrack": "Đang tải phụ đề tiếng Việt…",
  "link.autoTranslate": "Gaia tự dịch (Tiếng Việt)",
  "link.ownTrack": "Phụ đề tiếng Việt",
  "file.choose": "Chọn tệp",
  "file.none": "Chưa chọn tệp",
  "rank.lv": "Cấp {n}",
} as const;

export type MessageKey = keyof typeof vi;

const en: Record<MessageKey, string> = {
  "brand.tagline": "Your content · Your language · Your little world",
  "nav.read": "READ",
  "nav.read.sub": "Text & Articles",
  "nav.video": "VIDEO",
  "nav.video.sub": "Movies & Clips",
  "nav.saved": "SAVED",
  "nav.saved.sub": "Sentences & Vocab",
  "nav.library": "LIBRARY",
  "nav.library.sub": "Content & Garden",
  "nav.speaking": "SPEAKING",
  "nav.speaking.sub": "SRS Review",
  "nav.collapse": "Collapse",
  "nav.expand": "Expand",
  "nav.shortcuts": "Shortcuts",
  "top.voiceReading": "Voice & Reading",
  "top.speaking": "Speaking",
  "top.streak": "Streak",
  "top.signIn": "Sign in with Google",
  "ws.switch": "Switch workspace",
  "ws.switching": "Switching workspace…",
  "ws.hint": "Each workspace has its own library, saved items, review queue and garden.",
  "dict.title": "CHINESE–ENGLISH DICTIONARY",
  "dict.search": "Search: 你好, nihao, hello…",
  "dict.searchBtn": "Go",
  "dict.empty": "Click any Chinese word to see its meaning, pinyin and examples",
  "dict.saveWord": "♡ Save Word",
  "dict.savedWord": "♥ Saved",
  "dict.chars": "Single Characters",
  "dict.compounds": "Compounds",
  "dict.notFound": "Not found in the dictionary.",
  "dict.examples": "TATOEBA EXAMPLES",
  "dict.moreExamples": "+ Show more examples",
  "common.close": "Close",
  "common.cancel": "Cancel",
  "common.save": "Save",
  "common.delete": "Delete",
  "common.all": "All",
  "common.loading": "Loading…",
  "yt.loadingTranslationTrack": "Loading English subtitles…",
  "link.autoTranslate": "Auto-translate with Gaia (English)",
  "link.ownTrack": "English subtitles",
  "file.choose": "Choose File",
  "file.none": "No file chosen",
  "rank.lv": "Lv.{n}",
};

const ja: Record<MessageKey, string> = {
  "brand.tagline": "あなたのコンテンツ · あなたの言葉 · あなたの小さな世界",
  "nav.read": "読解",
  "nav.read.sub": "テキストと記事",
  "nav.video": "動画",
  "nav.video.sub": "映画とクリップ",
  "nav.saved": "保存",
  "nav.saved.sub": "文と単語",
  "nav.library": "ライブラリ",
  "nav.library.sub": "コンテンツと庭",
  "nav.speaking": "スピーキング",
  "nav.speaking.sub": "SRS 復習",
  "nav.collapse": "折りたたむ",
  "nav.expand": "広げる",
  "nav.shortcuts": "ショートカット",
  "top.voiceReading": "音声と読解",
  "top.speaking": "スピーキング",
  "top.streak": "連続記録",
  "top.signIn": "Googleでログイン",
  "ws.switch": "学習スペースを切り替え",
  "ws.switching": "学習スペースを切り替えています…",
  "ws.hint": "スペースごとにライブラリ、保存、復習キュー、庭が別々です。",
  "dict.title": "中日辞典",
  "dict.search": "検索：你好、nihao、こんにちは…",
  "dict.searchBtn": "検索",
  "dict.empty": "中国語の単語をクリックすると、意味・ピンイン・例文が表示されます",
  "dict.saveWord": "♡ 単語を保存",
  "dict.savedWord": "♥ 保存済み",
  "dict.chars": "一文字ずつ",
  "dict.compounds": "複合語",
  "dict.notFound": "辞書に見つかりません。",
  "dict.examples": "TATOEBA 例文",
  "dict.moreExamples": "+ 例文をもっと見る",
  "common.close": "閉じる",
  "common.cancel": "キャンセル",
  "common.save": "保存",
  "common.delete": "削除",
  "common.all": "すべて",
  "common.loading": "読み込み中…",
  "yt.loadingTranslationTrack": "日本語字幕を読み込み中…",
  "link.autoTranslate": "Gaia で自動翻訳（日本語）",
  "link.ownTrack": "日本語字幕",
  "file.choose": "ファイルを選択",
  "file.none": "未選択",
  "rank.lv": "Lv.{n}",
};

const ko: Record<MessageKey, string> = {
  "brand.tagline": "나의 콘텐츠 · 나의 언어 · 나의 작은 세계",
  "nav.read": "읽기",
  "nav.read.sub": "텍스트 및 기사",
  "nav.video": "영상",
  "nav.video.sub": "영화 및 클립",
  "nav.saved": "저장함",
  "nav.saved.sub": "문장 및 어휘",
  "nav.library": "라이브러리",
  "nav.library.sub": "콘텐츠 및 정원",
  "nav.speaking": "말하기",
  "nav.speaking.sub": "SRS 복습",
  "nav.collapse": "접기",
  "nav.expand": "펼치기",
  "nav.shortcuts": "단축키",
  "top.voiceReading": "음성 및 읽기",
  "top.speaking": "말하기",
  "top.streak": "연속 기록",
  "top.signIn": "Google로 로그인",
  "ws.switch": "학습 공간 바꾸기",
  "ws.switching": "학습 공간을 바꾸는 중…",
  "ws.hint": "공간마다 라이브러리, 저장함, 복습 대기열, 정원이 따로 있어요.",
  "dict.title": "중한 사전",
  "dict.search": "검색: 你好, nihao, 안녕하세요…",
  "dict.searchBtn": "검색",
  "dict.empty": "중국어 단어를 누르면 뜻, 병음, 예문을 볼 수 있어요",
  "dict.saveWord": "♡ 단어 저장",
  "dict.savedWord": "♥ 저장됨",
  "dict.chars": "한 글자씩",
  "dict.compounds": "복합어",
  "dict.notFound": "사전에서 찾을 수 없어요.",
  "dict.examples": "TATOEBA 예문",
  "dict.moreExamples": "+ 예문 더 보기",
  "common.close": "닫기",
  "common.cancel": "취소",
  "common.save": "저장",
  "common.delete": "삭제",
  "common.all": "전체",
  "common.loading": "불러오는 중…",
  "yt.loadingTranslationTrack": "한국어 자막 불러오는 중…",
  "link.autoTranslate": "Gaia 자동 번역 (한국어)",
  "link.ownTrack": "한국어 자막",
  "file.choose": "파일 선택",
  "file.none": "선택된 파일 없음",
  "rank.lv": "Lv.{n}",
};

const fr: Record<MessageKey, string> = {
  "brand.tagline": "Votre contenu · Votre langue · Votre petit monde",
  "nav.read": "LIRE",
  "nav.read.sub": "Textes et articles",
  "nav.video": "VIDÉO",
  "nav.video.sub": "Films et extraits",
  "nav.saved": "ENREGISTRÉS",
  "nav.saved.sub": "Phrases et vocabulaire",
  "nav.library": "BIBLIOTHÈQUE",
  "nav.library.sub": "Contenu et jardin",
  "nav.speaking": "ORAL",
  "nav.speaking.sub": "Révision SRS",
  "nav.collapse": "Replier",
  "nav.expand": "Déplier",
  "nav.shortcuts": "Raccourcis",
  "top.voiceReading": "Voix et lecture",
  "top.speaking": "Oral",
  "top.streak": "Série",
  "top.signIn": "Se connecter avec Google",
  "ws.switch": "Changer d'espace",
  "ws.switching": "Changement d'espace…",
  "ws.hint": "Chaque espace a sa propre bibliothèque, ses enregistrements, sa file de révision et son jardin.",
  "dict.title": "DICTIONNAIRE CHINOIS–FRANÇAIS",
  "dict.search": "Chercher : 你好, nihao, bonjour…",
  "dict.searchBtn": "OK",
  "dict.empty": "Cliquez sur un mot chinois pour voir son sens, son pinyin et des exemples",
  "dict.saveWord": "♡ Enregistrer le mot",
  "dict.savedWord": "♥ Enregistré",
  "dict.chars": "Caractère par caractère",
  "dict.compounds": "Mots composés",
  "dict.notFound": "Introuvable dans le dictionnaire.",
  "dict.examples": "EXEMPLES TATOEBA",
  "dict.moreExamples": "+ Plus d'exemples",
  "common.close": "Fermer",
  "common.cancel": "Annuler",
  "common.save": "Enregistrer",
  "common.delete": "Supprimer",
  "common.all": "Tout",
  "common.loading": "Chargement…",
  "yt.loadingTranslationTrack": "Chargement des sous-titres français…",
  "link.autoTranslate": "Traduction automatique par Gaia (français)",
  "link.ownTrack": "Sous-titres en français",
  "file.choose": "Choisir un fichier",
  "file.none": "Aucun fichier choisi",
  "rank.lv": "Niv. {n}",
};

const th: Record<MessageKey, string> = {
  "brand.tagline": "เนื้อหาของคุณ · ภาษาของคุณ · โลกใบเล็กของคุณ",
  "nav.read": "อ่าน",
  "nav.read.sub": "ข้อความและบทความ",
  "nav.video": "วิดีโอ",
  "nav.video.sub": "ภาพยนตร์และคลิป",
  "nav.saved": "บันทึกแล้ว",
  "nav.saved.sub": "ประโยคและคำศัพท์",
  "nav.library": "คลังเนื้อหา",
  "nav.library.sub": "เนื้อหาและสวน",
  "nav.speaking": "ฝึกพูด",
  "nav.speaking.sub": "ทบทวน SRS",
  "nav.collapse": "ย่อ",
  "nav.expand": "ขยาย",
  "nav.shortcuts": "ปุ่มลัด",
  "top.voiceReading": "เสียงและการอ่าน",
  "top.speaking": "ฝึกพูด",
  "top.streak": "ต่อเนื่อง",
  "top.signIn": "เข้าสู่ระบบด้วย Google",
  "ws.switch": "เปลี่ยนพื้นที่เรียน",
  "ws.switching": "กำลังเปลี่ยนพื้นที่เรียน…",
  "ws.hint": "แต่ละพื้นที่มีคลังเนื้อหา รายการที่บันทึก คิวทบทวน และสวนเป็นของตัวเอง",
  "dict.title": "พจนานุกรม จีน–ไทย",
  "dict.search": "ค้นหา: 你好, nihao, สวัสดี…",
  "dict.searchBtn": "ค้นหา",
  "dict.empty": "แตะคำภาษาจีนใดก็ได้เพื่อดูความหมาย พินอิน และตัวอย่าง",
  "dict.saveWord": "♡ บันทึกคำ",
  "dict.savedWord": "♥ บันทึกแล้ว",
  "dict.chars": "ทีละตัวอักษร",
  "dict.compounds": "คำประสม",
  "dict.notFound": "ไม่พบในพจนานุกรม",
  "dict.examples": "ประโยคตัวอย่าง TATOEBA",
  "dict.moreExamples": "+ ดูตัวอย่างเพิ่ม",
  "common.close": "ปิด",
  "common.cancel": "ยกเลิก",
  "common.save": "บันทึก",
  "common.delete": "ลบ",
  "common.all": "ทั้งหมด",
  "common.loading": "กำลังโหลด…",
  "yt.loadingTranslationTrack": "กำลังโหลดคำบรรยายภาษาไทย…",
  "link.autoTranslate": "Gaia แปลอัตโนมัติ (ภาษาไทย)",
  "link.ownTrack": "คำบรรยายภาษาไทย",
  "file.choose": "เลือกไฟล์",
  "file.none": "ยังไม่ได้เลือกไฟล์",
  "rank.lv": "เลเวล {n}",
};

const id: Record<MessageKey, string> = {
  "brand.tagline": "Kontenmu · Bahasamu · Dunia kecilmu",
  "nav.read": "BACA",
  "nav.read.sub": "Teks & Artikel",
  "nav.video": "VIDEO",
  "nav.video.sub": "Film & Klip",
  "nav.saved": "TERSIMPAN",
  "nav.saved.sub": "Kalimat & Kosakata",
  "nav.library": "PUSTAKA",
  "nav.library.sub": "Konten & Taman",
  "nav.speaking": "BICARA",
  "nav.speaking.sub": "Ulasan SRS",
  "nav.collapse": "Ciutkan",
  "nav.expand": "Bentangkan",
  "nav.shortcuts": "Pintasan",
  "top.voiceReading": "Suara & Membaca",
  "top.speaking": "Bicara",
  "top.streak": "Beruntun",
  "top.signIn": "Masuk dengan Google",
  "ws.switch": "Ganti ruang belajar",
  "ws.switching": "Mengganti ruang belajar…",
  "ws.hint": "Setiap ruang punya pustaka, simpanan, antrean ulasan, dan taman sendiri.",
  "dict.title": "KAMUS MANDARIN–INDONESIA",
  "dict.search": "Cari: 你好, nihao, halo…",
  "dict.searchBtn": "Cari",
  "dict.empty": "Ketuk kata Mandarin mana saja untuk melihat arti, pinyin, dan contoh",
  "dict.saveWord": "♡ Simpan kata",
  "dict.savedWord": "♥ Tersimpan",
  "dict.chars": "Per karakter",
  "dict.compounds": "Kata majemuk",
  "dict.notFound": "Tidak ditemukan di kamus.",
  "dict.examples": "CONTOH KALIMAT TATOEBA",
  "dict.moreExamples": "+ Contoh lainnya",
  "common.close": "Tutup",
  "common.cancel": "Batal",
  "common.save": "Simpan",
  "common.delete": "Hapus",
  "common.all": "Semua",
  "common.loading": "Memuat…",
  "yt.loadingTranslationTrack": "Memuat subtitel bahasa Indonesia…",
  "link.autoTranslate": "Terjemahan otomatis Gaia (bahasa Indonesia)",
  "link.ownTrack": "Subtitel bahasa Indonesia",
  "file.choose": "Pilih berkas",
  "file.none": "Belum ada berkas dipilih",
  "rank.lv": "Lv. {n}",
};

const ms: Record<MessageKey, string> = {
  "brand.tagline": "Kandungan anda · Bahasa anda · Dunia kecil anda",
  "nav.read": "BACA",
  "nav.read.sub": "Teks & Artikel",
  "nav.video": "VIDEO",
  "nav.video.sub": "Filem & Klip",
  "nav.saved": "DISIMPAN",
  "nav.saved.sub": "Ayat & Kosa kata",
  "nav.library": "PUSTAKA",
  "nav.library.sub": "Kandungan & Taman",
  "nav.speaking": "BERTUTUR",
  "nav.speaking.sub": "Ulang kaji SRS",
  "nav.collapse": "Kecilkan",
  "nav.expand": "Kembangkan",
  "nav.shortcuts": "Pintasan",
  "top.voiceReading": "Suara & Bacaan",
  "top.speaking": "Bertutur",
  "top.streak": "Berturut",
  "top.signIn": "Log masuk dengan Google",
  "ws.switch": "Tukar ruang belajar",
  "ws.switching": "Menukar ruang belajar…",
  "ws.hint": "Setiap ruang mempunyai pustaka, simpanan, giliran ulang kaji dan taman sendiri.",
  "dict.title": "KAMUS CINA–MELAYU",
  "dict.search": "Cari: 你好, nihao, helo…",
  "dict.searchBtn": "Cari",
  "dict.empty": "Ketik mana-mana perkataan Cina untuk melihat maksud, pinyin dan contoh",
  "dict.saveWord": "♡ Simpan perkataan",
  "dict.savedWord": "♥ Disimpan",
  "dict.chars": "Setiap aksara",
  "dict.compounds": "Kata majmuk",
  "dict.notFound": "Tiada dalam kamus.",
  "dict.examples": "CONTOH AYAT TATOEBA",
  "dict.moreExamples": "+ Lagi contoh",
  "common.close": "Tutup",
  "common.cancel": "Batal",
  "common.save": "Simpan",
  "common.delete": "Padam",
  "common.all": "Semua",
  "common.loading": "Memuatkan…",
  "yt.loadingTranslationTrack": "Memuatkan sari kata bahasa Melayu…",
  "link.autoTranslate": "Terjemahan automatik Gaia (bahasa Melayu)",
  "link.ownTrack": "Sari kata bahasa Melayu",
  "file.choose": "Pilih fail",
  "file.none": "Tiada fail dipilih",
  "rank.lv": "Tahap {n}",
};

const de: Record<MessageKey, string> = {
  "brand.tagline": "Deine Inhalte · Deine Sprache · Deine kleine Welt",
  "nav.read": "LESEN",
  "nav.read.sub": "Texte & Artikel",
  "nav.video": "VIDEO",
  "nav.video.sub": "Filme & Clips",
  "nav.saved": "GESPEICHERT",
  "nav.saved.sub": "Sätze & Wörter",
  "nav.library": "BIBLIOTHEK",
  "nav.library.sub": "Inhalte & Garten",
  "nav.speaking": "SPRECHEN",
  "nav.speaking.sub": "SRS-Wiederholung",
  "nav.collapse": "Einklappen",
  "nav.expand": "Ausklappen",
  "nav.shortcuts": "Tastenkürzel",
  "top.voiceReading": "Stimme & Lesen",
  "top.speaking": "Sprechen",
  "top.streak": "Serie",
  "top.signIn": "Mit Google anmelden",
  "ws.switch": "Lernbereich wechseln",
  "ws.switching": "Lernbereich wird gewechselt…",
  "ws.hint": "Jeder Lernbereich hat eigene Bibliothek, Gespeichertes, Wiederholungsliste und Garten.",
  "dict.title": "WÖRTERBUCH CHINESISCH–DEUTSCH",
  "dict.search": "Suche: 你好, nihao, hallo…",
  "dict.searchBtn": "Los",
  "dict.empty": "Klicke auf ein chinesisches Wort, um Bedeutung, Pinyin und Beispiele zu sehen",
  "dict.saveWord": "♡ Wort speichern",
  "dict.savedWord": "♥ Gespeichert",
  "dict.chars": "Einzelne Zeichen",
  "dict.compounds": "Komposita",
  "dict.notFound": "Nicht im Wörterbuch gefunden.",
  "dict.examples": "TATOEBA-BEISPIELE",
  "dict.moreExamples": "+ Mehr Beispiele zeigen",
  "common.close": "Schließen",
  "common.cancel": "Abbrechen",
  "common.save": "Speichern",
  "common.delete": "Löschen",
  "common.all": "Alle",
  "common.loading": "Wird geladen…",
  "yt.loadingTranslationTrack": "Deutsche Untertitel werden geladen…",
  "link.autoTranslate": "Automatisch mit Gaia übersetzen (Deutsch)",
  "link.ownTrack": "Deutsche Untertitel",
  "file.choose": "Datei auswählen",
  "file.none": "Keine Datei ausgewählt",
  "rank.lv": "Lv. {n}",
};

const it: Record<MessageKey, string> = {
  "brand.tagline": "I tuoi contenuti · La tua lingua · Il tuo piccolo mondo",
  "nav.read": "LEGGI",
  "nav.read.sub": "Testi e articoli",
  "nav.video": "VIDEO",
  "nav.video.sub": "Film e clip",
  "nav.saved": "SALVATI",
  "nav.saved.sub": "Frasi e lessico",
  "nav.library": "LIBRERIA",
  "nav.library.sub": "Contenuti e giardino",
  "nav.speaking": "PARLA",
  "nav.speaking.sub": "Ripasso SRS",
  "nav.collapse": "Comprimi",
  "nav.expand": "Espandi",
  "nav.shortcuts": "Scorciatoie",
  "top.voiceReading": "Voce e lettura",
  "top.speaking": "Parlato",
  "top.streak": "Serie",
  "top.signIn": "Accedi con Google",
  "ws.switch": "Cambia spazio di studio",
  "ws.switching": "Cambio spazio di studio…",
  "ws.hint": "Ogni spazio ha la sua libreria, i suoi salvati, la coda di ripasso e il giardino.",
  "dict.title": "DIZIONARIO CINESE–ITALIANO",
  "dict.search": "Cerca: 你好, nihao, ciao…",
  "dict.searchBtn": "Vai",
  "dict.empty": "Clicca una parola cinese per vederne significato, pinyin ed esempi",
  "dict.saveWord": "♡ Salva parola",
  "dict.savedWord": "♥ Salvata",
  "dict.chars": "Caratteri singoli",
  "dict.compounds": "Composti",
  "dict.notFound": "Non trovato nel dizionario.",
  "dict.examples": "ESEMPI DA TATOEBA",
  "dict.moreExamples": "+ Mostra altri esempi",
  "common.close": "Chiudi",
  "common.cancel": "Annulla",
  "common.save": "Salva",
  "common.delete": "Elimina",
  "common.all": "Tutti",
  "common.loading": "Caricamento…",
  "yt.loadingTranslationTrack": "Caricamento sottotitoli italiani…",
  "link.autoTranslate": "Traduzione automatica con Gaia (italiano)",
  "link.ownTrack": "Sottotitoli italiani",
  "file.choose": "Scegli file",
  "file.none": "Nessun file selezionato",
  "rank.lv": "Liv. {n}",
};

const ru: Record<MessageKey, string> = {
  "brand.tagline": "Ваши материалы · Ваш язык · Ваш маленький мир",
  "nav.read": "ЧТЕНИЕ",
  "nav.read.sub": "Тексты и статьи",
  "nav.video": "ВИДЕО",
  "nav.video.sub": "Фильмы и клипы",
  "nav.saved": "СОХРАНЁННОЕ",
  "nav.saved.sub": "Фразы и слова",
  "nav.library": "БИБЛИОТЕКА",
  "nav.library.sub": "Материалы и сад",
  "nav.speaking": "ГОВОРЕНИЕ",
  "nav.speaking.sub": "Повторение SRS",
  "nav.collapse": "Свернуть",
  "nav.expand": "Развернуть",
  "nav.shortcuts": "Горячие клавиши",
  "top.voiceReading": "Голос и чтение",
  "top.speaking": "Говорение",
  "top.streak": "Серия",
  "top.signIn": "Войти через Google",
  "ws.switch": "Сменить пространство",
  "ws.switching": "Смена пространства…",
  "ws.hint": "У каждого пространства своя библиотека, сохранённое, очередь повторения и сад.",
  "dict.title": "КИТАЙСКО–РУССКИЙ СЛОВАРЬ",
  "dict.search": "Поиск: 你好, nihao, привет…",
  "dict.searchBtn": "Найти",
  "dict.empty": "Нажмите на любое китайское слово, чтобы увидеть значение, пиньинь и примеры",
  "dict.saveWord": "♡ Сохранить слово",
  "dict.savedWord": "♥ Сохранено",
  "dict.chars": "Отдельные иероглифы",
  "dict.compounds": "Составные слова",
  "dict.notFound": "Нет в словаре.",
  "dict.examples": "ПРИМЕРЫ ИЗ TATOEBA",
  "dict.moreExamples": "+ Показать ещё примеры",
  "common.close": "Закрыть",
  "common.cancel": "Отмена",
  "common.save": "Сохранить",
  "common.delete": "Удалить",
  "common.all": "Все",
  "common.loading": "Загрузка…",
  "yt.loadingTranslationTrack": "Загрузка русских субтитров…",
  "link.autoTranslate": "Автоперевод Gaia (русский)",
  "link.ownTrack": "Русские субтитры",
  "file.choose": "Выберите файл",
  "file.none": "Файл не выбран",
  "rank.lv": "Ур. {n}",
};

export const MESSAGES: Record<WorkspaceId, Record<MessageKey, string>> = { vi, en, ja, ko, fr, th, id, ms, de, it, ru };

/** Workspaces whose UI copy comes from a locale catalog keyed by English. */
export type LocaleWs = Exclude<WorkspaceId, "vi" | "en">;
/** UI copy for ja/ko/fr/th/id/ms/de/it/ru, keyed by the English string written in L(vi, en). */
export const LOCALES: Record<LocaleWs, Record<string, string>> = { ja: jaL, ko: koL, fr: frL, th: thL, id: idL, ms: msL, de: deL, it: itL, ru: ruL };

type Pattern = { re: RegExp; out: string; order: number[] };
const patternCache = new WeakMap<object, Pattern[]>();
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Template keys ("{0} min", "Sentence {0} of {1}") become anchored regexes. A key whose literal text
 * is very short ("{0}s") only matches numbers, so it can't swallow unrelated strings.
 */
function patternsFor(dict: Record<string, string>): Pattern[] {
  const hit = patternCache.get(dict);
  if (hit) return hit;
  const out: Pattern[] = [];
  for (const [key, val] of Object.entries(dict)) {
    if (!/\{\d\}/.test(key)) continue;
    const parts = key.split(/(\{\d\})/);
    const literal = parts.filter((p) => !/^\{\d\}$/.test(p)).join("");
    const cap = literal.replace(/\s/g, "").length < 4 ? "([\\d.,:+\\-–]+)" : "([\\s\\S]+?)";
    const order: number[] = [];
    const src = parts.map((p) => (/^\{\d\}$/.test(p) ? (order.push(Number(p[1])), cap) : escapeRe(p))).join("");
    out.push({ re: new RegExp(`^${src}$`), out: val, order });
  }
  // Most specific (longest literal text) first.
  out.sort((a, b) => b.re.source.length - a.re.source.length);
  patternCache.set(dict, out);
  return out;
}

/** Translate an English UI string into ja/ko/fr/th/id/ms; untranslated strings fall back to English. */
export function localize(enText: string, ws: LocaleWs): string {
  const dict = LOCALES[ws];
  const exact = dict[enText];
  if (exact !== undefined) return exact;
  for (const p of patternsFor(dict)) {
    const m = p.re.exec(enText);
    if (!m) continue;
    const args: string[] = [];
    p.order.forEach((n, i) => {
      const v = m[i + 1];
      args[n] = dict[v] ?? v;
    });
    return p.out.replace(/\{(\d)\}/g, (_, n: string) => args[Number(n)] ?? "");
  }
  return enText;
}

/** Catalog copy in the active workspace's language; {name} placeholders are filled from vars. */
export function t(key: MessageKey, vars?: Record<string, string | number>): string {
  const s = MESSAGES[activeWorkspace()][key];
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
}

/**
 * In-place copy: Vietnamese first, English second. The English string is also the key into the
 * locale catalogs (src/i18n/locales), so every L() call is translated in all eight workspaces.
 */
export function L(viText: string, enText: string): string {
  const ws = activeWorkspace();
  if (ws === "vi") return viText;
  if (ws === "en") return enText;
  return localize(enText, ws);
}

/** True outside the Hoa – Việt workspace (every other workspace builds on the English data). */
export const isEn = () => activeWorkspace() !== "vi";
export const isVi = () => activeWorkspace() === "vi";
