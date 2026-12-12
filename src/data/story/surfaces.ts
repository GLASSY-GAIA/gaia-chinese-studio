import type { BackgroundId, HskStage, SceneHotspot } from "@/types/story";
import { toPinyin } from "./author";

/*
 * Every spot of a scene teaches a word. Props and the NPC have their own hotspots; everything else
 * (wall, floor, ceiling, tables, windows…) is a "surface" found here by where the learner clicked.
 * Zones are in scene units (1600 × 900, the SceneArt viewBox) and are checked in order: first hit wins.
 * Anything not covered falls back to 墙 (wall) above the floor line and 地板 (floor) below it.
 */

type Word = readonly [word: string, en: string, vi: string, hsk: HskStage];
type Zone = { x: number; y: number; w: number; h: number; word: Word };

const W = {
  wall: ["墙", "wall", "bức tường", 3],
  floor: ["地板", "floor", "sàn nhà", 4],
  ceiling: ["天花板", "ceiling", "trần nhà", 6],
  table: ["桌子", "table", "cái bàn", 1],
  stool: ["凳子", "stool", "ghế đẩu", 4],
  seat: ["座位", "seat", "chỗ ngồi", 4],
  window: ["窗户", "window", "cửa sổ", 3],
  plant: ["植物", "plant", "cây cảnh", 4],
  pillar: ["柱子", "pillar", "cột", 6],
  shelf: ["架子", "shelf", "cái kệ", 5],
  glass: ["玻璃", "glass", "kính", 5],
  counter: ["台子", "counter", "quầy", 5],
  tile: ["瓷砖", "tile", "gạch men", 7],
  stage: ["舞台", "stage", "sân khấu", 5],
  screen: ["屏幕", "screen", "màn hình", 5],
  checkout: ["收银台", "checkout counter", "quầy thu ngân", 5],
  storefront: ["门头", "shop front", "mặt tiền cửa hàng", 7],
  door: ["门", "door", "cửa", 2],
  // 美宜佳 store
  lamp: ["灯", "light, lamp", "đèn", 3],
  fridge: ["冷柜", "drinks refrigerator", "tủ lạnh trưng bày", 6],
  goodsShelf: ["货架", "store shelf", "kệ hàng", 6],
  priceTag: ["价签", "price tag", "thẻ giá", 6],
  freezer: ["冰柜", "chest freezer", "tủ đông", 6],
  cashier: ["收银台", "checkout counter", "quầy thu ngân", 5],
  street: ["街道", "street", "đường phố", 4],
  tree: ["榕树", "banyan tree", "cây đa", 7],
  sky: ["天空", "sky", "bầu trời", 5],
  shopSign: ["招牌", "shop sign", "biển hiệu", 6],
  parcelCounter: ["服务台", "service counter", "quầy dịch vụ", 6],
  display: ["展示架", "display stand", "kệ trưng bày", 7],
  cigarette: ["烟柜", "cigarette cabinet", "tủ thuốc lá", 7],
  reception: ["前台", "front desk", "quầy lễ tân", 3],
  queueScreen: ["叫号屏", "queue-number screen", "màn hình gọi số", 4],
  bench: ["长椅", "bench", "ghế dài", 5],
  hours: ["营业时间", "opening hours", "giờ mở cửa", 4],
  // 广州菜市场
  awning: ["雨棚", "market canopy", "mái che", 7],
  bulb: ["灯泡", "light bulb", "bóng đèn", 5],
  stall: ["摊位", "market stall", "sạp hàng", 6],
  aisle: ["过道", "aisle", "lối đi", 6],
  ground: ["地面", "ground, floor", "mặt đất, sàn", 4],
  crate: ["菜筐", "vegetable crate", "sọt rau", 7],
  basket: ["竹筐", "bamboo basket", "sọt tre", 7],
  hook: ["铁钩", "meat hook", "móc sắt", 7],
  tank: ["鱼缸", "fish tank", "bể cá", 5],
  hose: ["水管", "water hose", "ống nước", 6],
  tray: ["木盘", "wooden tray", "khay gỗ", 6],
  sack: ["麻袋", "hemp sack", "bao tải", 7],
  showcase: ["玻璃柜", "glass display case", "tủ kính", 6],
  scaleTable: ["秤台", "weighing table", "bàn cân", 7],
  archway: ["牌坊", "memorial archway (market gate)", "cổng chào", 7],
  plasticStool: ["塑料凳", "plastic stool", "ghế nhựa", 6],
  board: ["价目牌", "price board", "bảng giá", 6],
  // 瑞幸咖啡
  officeTower: ["写字楼", "office building", "toà nhà văn phòng", 6],
  pavement: ["人行道", "pavement, sidewalk", "vỉa hè", 6],
  commuter: ["上班族", "commuter, office worker", "dân công sở", 6],
  shopWindow: ["橱窗", "shop window", "tủ kính trưng bày", 6],
  planter: ["花坛", "flower bed", "bồn hoa", 6],
  bar: ["吧台", "bar counter", "quầy bar", 6],
  pendant: ["吊灯", "pendant lamp", "đèn thả", 6],
  cupStack: ["纸杯", "paper cups", "cốc giấy", 5],
  pickupCounter: ["取餐台", "pickup counter", "quầy lấy đồ", 5],
  desk: ["办公桌", "office desk", "bàn làm việc", 4],
  chair: ["椅子", "chair", "cái ghế", 1],
  skyline: ["高楼", "high-rise buildings", "nhà cao tầng", 4],
  // Drawn objects the art tags with data-surface (picked by what is actually under the pointer)
  poster: ["海报", "poster", "áp phích", 5],
  lantern: ["灯笼", "lantern", "đèn lồng", 6],
  clock: ["时钟", "clock", "đồng hồ", 3],
  scroll: ["字画", "calligraphy scroll", "tranh chữ", 7],
  painting: ["国画", "ink painting", "tranh thủy mặc", 6],
  couplet: ["对联", "couplet scroll", "câu đối", 7],
  bamboo: ["竹子", "bamboo", "cây tre", 5],
  sconce: ["壁灯", "wall lamp", "đèn tường", 6],
  frame: ["画框", "picture frame", "khung tranh", 6],
  teaShelf: ["茶具架", "tea-set shelf", "kệ ấm chén", 7],
  menuTags: ["菜牌", "menu tags", "bảng tên món", 6],
  lattice: ["花窗", "lattice window", "cửa sổ hoa văn", 7],
  customer: ["顾客", "customer", "khách hàng", 4],
  rope: ["隔离带", "queue rope", "dây chắn xếp hàng", 7],
  stringLights: ["彩灯", "string lights", "đèn dây", 6],
  banner: ["横幅", "banner", "băng rôn", 6],
  fan: ["风扇", "electric fan", "quạt điện", 4],
  bucket: ["水桶", "bucket", "xô nước", 5],
  scale: ["电子秤", "electronic scale", "cân điện tử", 6],
  chopping: ["案板", "chopping board", "thớt", 7],
  cloud: ["云", "cloud", "mây", 3],
  ebike: ["电动车", "e-bike", "xe điện", 5],
  sauceBar: ["调料台", "sauce bar", "quầy nước chấm", 6],
  whiteboard: ["白板", "whiteboard", "bảng trắng", 6],
  // Scene objects drawn in the rooms (the 2.5D depth pass): each names what is actually there
  rafter: ["房梁", "roof beam, rafters", "xà nhà", 7],
  beam: ["横梁", "crossbeam", "xà ngang", 7],
  eaves: ["屋檐", "eaves", "mái hiên", 7],
  roof: ["屋顶", "roof", "mái nhà", 6],
  kitchenWindow: ["出菜口", "kitchen pass-through window", "ô chuyển món từ bếp", 7],
  frostedGlass: ["磨砂玻璃", "frosted glass", "kính mờ", 7],
  rail: ["挂杆", "hanging rail", "thanh treo", 7],
  ladle: ["汤勺", "ladle", "cái muôi", 6],
  plates: ["碗碟", "bowls and plates", "bát đĩa", 6],
  stove: ["炉灶", "stove", "bếp lò", 6],
  sun: ["太阳", "sun", "mặt trời", 2],
  moon: ["月亮", "moon", "mặt trăng", 3],
  stars: ["星星", "stars", "ngôi sao", 4],
  hill: ["山", "hills, mountain", "núi", 1],
  river: ["河", "river", "sông", 3],
  trees: ["树", "tree", "cây", 3],
  grass: ["草地", "lawn, grass", "bãi cỏ", 4],
  building: ["楼房", "building", "tòa nhà", 3],
  road: ["马路", "road", "đường cái", 4],
  curb: ["路边", "roadside, curb", "lề đường", 5],
  crosswalk: ["斑马线", "zebra crossing", "vạch qua đường", 6],
  passerby: ["路人", "passer-by", "người qua đường", 6],
  railing: ["栏杆", "railing", "lan can", 6],
  fence: ["篱笆", "fence", "hàng rào", 6],
  pole: ["柱子", "pole, post", "cột", 6],
  streetLamp: ["路灯", "street lamp", "đèn đường", 5],
  rain: ["雨", "rain", "mưa", 1],
  puddle: ["水坑", "puddle", "vũng nước", 6],
  baseboard: ["踢脚线", "skirting board", "len chân tường", 7],
  wallTiles: ["墙砖", "wall tiles", "gạch ốp tường", 7],
  curtain: ["窗帘", "curtain", "rèm cửa", 5],
  sofa: ["沙发", "sofa", "ghế sofa", 4],
  bed: ["床", "bed", "giường", 2],
  cabinet: ["柜子", "cabinet", "cái tủ", 4],
  homeFridge: ["冰箱", "refrigerator", "tủ lạnh", 3],
  bookshelf: ["书架", "bookshelf", "giá sách", 3],
  rug: ["地毯", "rug", "tấm thảm", 5],
  vent: ["通风口", "air vent", "lỗ thông gió", 7],
  pipe: ["管道", "pipe", "đường ống", 6],
  socket: ["插座", "power socket", "ổ cắm", 5],
  ceilingLight: ["吊灯", "ceiling light", "đèn trần", 6],
  spotlight: ["射灯", "spotlight", "đèn chiếu", 7],
  speaker: ["音箱", "loudspeaker", "loa", 6],
  camera: ["摄像机", "camera", "máy quay", 5],
  cable: ["电线", "cable", "dây điện", 6],
  train: ["列车", "train", "đoàn tàu", 3],
  platformEdge: ["站台边", "platform edge", "mép sân ga", 6],
  platform: ["站台", "platform", "sân ga", 5],
  escalator: ["扶梯", "escalator", "thang cuốn", 6],
  turnstile: ["闸机", "fare gate", "cửa soát vé", 7],
  car: ["汽车", "car", "ô tô", 2],
  windshield: ["挡风玻璃", "windshield", "kính chắn gió", 7],
  dashboard: ["仪表盘", "dashboard", "bảng đồng hồ xe", 7],
  carSeat: ["座椅", "car seat", "ghế xe", 5],
  steering: ["方向盘", "steering wheel", "vô lăng", 6],
  barrier: ["隔离栏", "crowd barrier", "rào chắn", 7],
  crowd: ["人群", "crowd", "đám đông", 5],
  audience: ["观众", "audience", "khán giả", 4],
  podium: ["讲台", "podium", "bục giảng", 5],
  gate: ["大门", "gate", "cổng", 3],
  noticeBoard: ["公告栏", "notice board", "bảng thông báo", 6],
  brickWall: ["砖墙", "brick wall", "tường gạch", 6],
  partition: ["隔板", "partition", "vách ngăn", 7],
  steamer: ["蒸笼", "bamboo steamer", "xửng hấp", 6],
  cart: ["推车", "cart", "xe đẩy", 5],
  mat: ["垫子", "mat", "tấm thảm lót", 5],
  hood: ["油烟机", "range hood", "máy hút mùi", 7],
  sink: ["水槽", "sink", "bồn rửa", 6],
  tray2: ["托盘", "tray", "khay", 6],
  bottles: ["瓶子", "bottles", "chai lọ", 3],
  jar: ["坛子", "earthen jar", "cái vò", 7],
  booth: ["卡座", "booth seat", "ghế dài kiểu buồng", 7],
  cushion: ["靠垫", "cushion", "gối tựa", 6],
  sneezeGuard: ["防护罩", "sneeze guard", "tấm chắn", 7],
  ledge: ["台沿", "ledge", "gờ bàn", 7],
  slats: ["木格栅", "wooden slats", "nan gỗ", 7],
  terminal: ["航站楼", "airport terminal", "nhà ga sân bay", 6],
  luggage: ["行李", "luggage", "hành lý", 3],
  plant2: ["盆栽", "potted plant", "chậu cây", 6],
  light: ["灯光", "light", "ánh đèn", 4],
  rider: ["外卖员", "delivery rider", "shipper giao đồ ăn", 6],
  tunnel: ["隧道", "tunnel", "đường hầm", 6],
  kiosk: ["充电站", "charging kiosk", "trạm sạc", 6],
  plane: ["飞机", "aeroplane", "máy bay", 1],
  checkinSign: ["值机牌", "check-in sign", "biển quầy làm thủ tục", 7],
  square: ["广场", "square, plaza", "quảng trường", 4],
  station: ["车站", "station", "nhà ga", 2],
  boxes: ["箱子", "boxes", "cái hộp", 4],
  tofu: ["豆腐", "tofu", "đậu phụ", 4],
  enoki: ["金针菇", "enoki mushrooms", "nấm kim châm", 7],
  dip: ["蘸料", "dipping sauce", "nước chấm", 7],
  chopsticks: ["筷子", "chopsticks", "đũa", 3],
  greens: ["青菜", "leafy greens", "rau xanh", 3],
  snack: ["小吃", "snacks", "đồ ăn vặt", 4],
  fruit: ["水果", "fruit", "hoa quả", 1],
  dispenser: ["饮水机", "water dispenser", "máy lọc nước", 6],
  vase: ["花瓶", "vase", "bình hoa", 5],
  photo: ["照片", "photo", "bức ảnh", 3],
  stanchion: ["栏杆柱", "queue post", "cột chắn xếp hàng", 7],
  boardGame: ["桌游", "board games", "trò chơi cờ bàn", 7],
  exitSign: ["出口", "exit sign", "biển lối ra", 2],
  bowl: ["碗", "bowl", "cái bát", 2],
  // The props the Haidilao scenes draw on their own (not a hotspot of the current line): each answers with its own name
  fattyBeef: ["肥牛", "fatty beef rolls", "thịt bò mỡ cuộn", 7],
  porkBelly: ["五花肉", "pork belly", "thịt ba chỉ", 7],
  napaCabbage: ["白菜", "napa cabbage", "cải thảo", 4],
  sourPlum: ["酸梅汤", "sour plum drink", "nước mơ chua", 7],
  lemonWater: ["柠檬水", "lemon water", "nước chanh", 5],
  watermelon: ["西瓜", "watermelon", "dưa hấu", 2],
  yuanyangPot: ["鸳鸯锅", "split twin-flavour hot pot", "nồi lẩu hai ngăn", 7],
  tomatoPot: ["番茄锅", "tomato broth pot", "nồi lẩu cà chua", 7],
  hotpot: ["火锅", "hot pot", "lẩu", 4],
  orderTablet: ["平板", "tablet", "máy tính bảng", 6],
  receipt: ["小票", "receipt", "hóa đơn", 6],
  qrCode: ["二维码", "QR code", "mã QR", 5],
  gift: ["礼物", "gift", "quà tặng", 3],
  bankCard: ["银行卡", "bank card", "thẻ ngân hàng", 4],
  nails: ["美甲", "manicure", "làm móng", 7],
  noodles: ["面条", "noodles", "mì sợi", 2],
} as const satisfies Record<string, Word>;

export type SurfaceKey = keyof typeof W;
export const isSurfaceKey = (k: string | null | undefined): k is SurfaceKey => Boolean(k && k in W);
/** [word, en, vi, hsk] for a data-surface key (stages with their own surface tables use this first). */
export const surfaceWord = (k: string | null | undefined) => (isSurfaceKey(k) ? W[k] : null);

const z = (x: number, y: number, w: number, h: number, word: Word): Zone => ({ x, y, w, h, word });

const ZONES: Partial<Record<BackgroundId, { floorY: number; zones: Zone[] }>> = {
  entrance_facade: {
    floorY: 640,
    zones: [
      z(0, 0, 1600, 180, W.storefront),
      z(460, 196, 392, 444, W.door),
      z(270, 590, 230, 130, W.table),
      z(836, 570, 190, 140, W.table),
      z(1470, 420, 130, 230, W.plant),
      z(0, 696, 1600, 112, W.stool),
    ],
  },
  reception_desk: {
    floorY: 600,
    zones: [
      z(110, 80, 480, 270, W.queueScreen),
      z(720, 190, 240, 150, W.hours),
      z(60, 464, 1000, 436, W.reception),
      z(1470, 470, 130, 230, W.plant),
    ],
  },
  waiting_area: {
    floorY: 560,
    zones: [
      z(60, 60, 400, 220, W.queueScreen),
      z(940, 80, 300, 170, W.window),
      z(90, 470, 420, 156, W.bench),
      z(760, 470, 420, 156, W.bench),
      z(560, 600, 300, 162, W.table),
      z(1470, 430, 130, 230, W.plant),
    ],
  },
  dining_booth: {
    floorY: 640,
    zones: [
      z(60, 60, 350, 190, W.window),
      z(700, 290, 260, 50, W.shelf),
      z(0, 250, 1080, 180, W.seat),
      z(0, 580, 1080, 320, W.table),
      z(1056, 0, 44, 900, W.pillar),
    ],
  },
  sauce_bar: {
    floorY: 646,
    zones: [
      z(0, 0, 1600, 140, W.ceiling),
      z(40, 294, 1000, 78, W.glass),
      z(10, 400, 1060, 246, W.counter),
      z(0, 140, 1080, 154, W.tile),
      z(0, 372, 1080, 28, W.tile),
    ],
  },
  noodle_stage: {
    floorY: 560,
    zones: [
      z(420, 60, 620, 420, W.stage),
      z(20, 686, 1060, 214, W.table),
    ],
  },
  checkout_counter: {
    floorY: 520,
    zones: [
      z(0, 0, 1600, 24, W.ceiling),
      z(820, 160, 220, 150, W.screen),
      z(50, 150, 300, 280, W.shelf),
      z(20, 484, 1060, 416, W.checkout),
      z(1470, 300, 130, 230, W.plant),
    ],
  },
  // 美宜佳 zones (src/components/story/art/MeiyijiaArt.tsx)
  myj_storefront: {
    floorY: 700,
    zones: [
      z(64, 27, 896, 117, W.shopSign),
      z(1000, 0, 600, 160, W.sky),
      z(940, 60, 200, 640, W.tree),
      z(1100, 160, 500, 560, W.street),
      z(32, 198, 256, 414, W.window),
      z(768, 198, 224, 225, W.window),
    ],
  },
  myj_drinks: {
    floorY: 756,
    zones: [
      z(0, 0, 1600, 70, W.lamp),
      z(16, 70, 1568, 664, W.fridge),
    ],
  },
  myj_snacks: {
    floorY: 756,
    zones: [
      z(0, 0, 1600, 70, W.lamp),
      z(28, 300, 1524, 24, W.priceTag),
      z(28, 507, 1524, 24, W.priceTag),
      z(28, 714, 1524, 24, W.priceTag),
      z(28, 96, 1524, 650, W.goodsShelf),
    ],
  },
  myj_instant: {
    floorY: 760,
    zones: [
      z(0, 0, 1600, 70, W.lamp),
      z(28, 96, 1524, 440, W.goodsShelf),
      z(1056, 522, 480, 180, W.display),
      z(16, 702, 1568, 198, W.counter),
    ],
  },
  myj_daily: {
    floorY: 774,
    zones: [
      z(0, 0, 1600, 70, W.lamp),
      z(28, 96, 1524, 404, W.goodsShelf),
      z(24, 504, 1552, 270, W.freezer),
    ],
  },
  myj_promo: {
    floorY: 756,
    zones: [
      z(0, 0, 1600, 60, W.lamp),
      z(24, 63, 1008, 396, W.display),
      z(1056, 60, 544, 140, W.priceTag),
      z(24, 468, 1008, 252, W.goodsShelf),
    ],
  },
  myj_cashier: {
    floorY: 522,
    zones: [
      z(0, 0, 1600, 70, W.lamp),
      z(880, 108, 688, 396, W.cigarette),
      z(0, 522, 1600, 378, W.cashier),
    ],
  },
  myj_parcel: {
    floorY: 684,
    zones: [
      z(0, 0, 1600, 60, W.lamp),
      z(24, 63, 1008, 414, W.shelf),
      z(1056, 90, 512, 90, W.shopSign),
      z(0, 684, 1600, 216, W.parcelCounter),
    ],
  },
};

/** 广州菜市场 zones share one stall layout (src/components/story/art/GuangzhouMarketArt.tsx). */
function marketZone(display: Word, extra: Zone[] = [], back: Word = W.aisle): { floorY: number; zones: Zone[] } {
  return {
    floorY: 780,
    zones: [
      ...extra,
      z(0, 0, 1600, 64, W.awning),
      z(48, 12, 960, 92, W.shopSign),
      z(1040, 96, 220, 120, W.board),
      z(30, 104, 1000, 616, display),
      z(0, 716, 1110, 184, W.stall),
      z(1010, 64, 590, 716, back),
    ],
  };
}

const MARKET: Partial<Record<BackgroundId, { floorY: number; zones: Zone[] }>> = {
  gzm_entrance: { floorY: 780, zones: [z(48, 0, 1000, 140, W.archway), z(1010, 40, 590, 740, W.aisle), z(30, 480, 1000, 300, W.stall), z(0, 780, 1600, 120, W.ground)] },
  gzm_veg: marketZone(W.crate),
  gzm_fruit: marketZone(W.basket),
  gzm_meat: marketZone(W.stall, [z(1020, 64, 560, 140, W.hook)]),
  gzm_seafood: marketZone(W.tank, [z(1300, 640, 300, 140, W.hose)]),
  gzm_tofu: marketZone(W.tray),
  gzm_dry: marketZone(W.sack),
  gzm_deli: marketZone(W.showcase),
  gzm_scale: marketZone(W.scaleTable, [z(1100, 620, 200, 160, W.plasticStool)]),
  gzm_pay: marketZone(W.counter),
};

/**
 * 瑞幸咖啡 environments, authored in their own scene units (1200 × 675, the LuckinArt viewBox) and
 * scaled to 1600 × 900 here, so they line up with the art (src/components/story/art/LuckinArt.tsx).
 */
const lz = (x: number, y: number, w: number, h: number, word: Word): Zone => z(x * (4 / 3), y * (4 / 3), w * (4 / 3), h * (4 / 3), word);
const LUCKIN: Partial<Record<BackgroundId, { floorY: number; zones: Zone[] }>> = {
  lk_outside: {
    floorY: 470 * (4 / 3),
    zones: [lz(40, 40, 740, 100, W.shopSign), lz(40, 140, 740, 330, W.shopWindow), lz(40, 470, 1160, 70, W.planter), lz(780, 0, 420, 470, W.officeTower), lz(0, 470, 1200, 205, W.pavement), lz(0, 0, 40, 470, W.officeTower), lz(0, 0, 1200, 40, W.sky)],
  },
  lk_inside: {
    floorY: 478 * (4 / 3),
    zones: [lz(0, 0, 1200, 30, W.pendant), lz(400, 60, 360, 140, W.shelf), lz(40, 216, 360, 80, W.cupStack), lz(0, 380, 790, 98, W.bar), lz(820, 60, 360, 300, W.window), lz(0, 478, 1200, 197, W.floor)],
  },
  lk_pickup: {
    floorY: 478 * (4 / 3),
    zones: [lz(0, 0, 1200, 30, W.pendant), lz(440, 60, 340, 200, W.shelf), lz(0, 408, 790, 70, W.pickupCounter), lz(0, 478, 1200, 197, W.floor)],
  },
  lk_office: {
    floorY: 480 * (4 / 3),
    zones: [lz(560, 40, 640, 330, W.skyline), lz(0, 420, 790, 60, W.desk), lz(680, 380, 120, 100, W.chair), lz(0, 480, 1200, 195, W.floor)],
  },
};

const DEFAULT = { floorY: 600, zones: [] as Zone[] };

/**
 * The word under a click on the scene, as a hotspot anchored on the click point (x, y in % of the stage).
 * `drawn` is the data-surface key of the object actually painted under the pointer (poster, door,
 * lantern…, found by the stage); it wins. Then the zone table, then 墙 / 地板 as the last fallback.
 */
export function surfaceAt(bg: BackgroundId, xPct: number, yPct: number, drawn?: string | null): SceneHotspot {
  const { floorY, zones } = ZONES[bg] ?? MARKET[bg] ?? LUCKIN[bg] ?? DEFAULT;
  const sx = (xPct / 100) * 1600;
  const sy = (yPct / 100) * 900;
  const hit = zones.find((r) => sx >= r.x && sx <= r.x + r.w && sy >= r.y && sy <= r.y + r.h);
  const [word, en, vi, hsk] = isSurfaceKey(drawn) ? W[drawn] : (hit?.word ?? (sy >= floorY ? (MARKET[bg] ? W.ground : W.floor) : W.wall));
  return {
    id: `surface:${bg}:${word}`,
    word,
    pinyin: toPinyin(word),
    glossByLang: { en, vi },
    hskLevel: hsk,
    bounds: { x: Math.max(0, xPct - 1.5), y: Math.max(0, yPct - 2), w: 3, h: 4 },
  };
}

/**
 * The word a scene prop drawn by the stage itself answers to (its slot art icon → surface key), so a
 * click on the pork plate says 五花肉, not 桌子 from the table under it.
 */
export const PROP_ICON_SURFACE: Record<string, SurfaceKey> = {
  lantern: "lantern",
  beef_slices: "fattyBeef",
  pork_slices: "porkBelly",
  cabbage: "napaCabbage",
  tofu: "tofu",
  enoki: "enoki",
  greens: "greens",
  sour_plum: "sourPlum",
  lemon_water: "lemonWater",
  watermelon: "watermelon",
  fruit: "fruit",
  snack: "snack",
  nail: "nails",
  pot_twin: "yuanyangPot",
  pot_tomato: "tomatoPot",
  tablet: "orderTablet",
  receipt: "receipt",
  qr: "qrCode",
  gift: "gift",
  card: "bankCard",
  chopsticks: "chopsticks",
  noodle_long: "noodles",
  sauce_sesame: "dip",
  sauce_garlic: "dip",
  sauce_chili: "dip",
  sauce_scallion: "dip",
  sauce_cilantro: "dip",
  sauce_oil: "dip",
  sauce_beef: "dip",
};
/** The surface key for a drawn prop icon (pots and sauces by family), or undefined. */
export const propIconSurface = (icon: string): SurfaceKey | undefined =>
  PROP_ICON_SURFACE[icon] ?? (icon.startsWith("pot_") ? "hotpot" : icon.startsWith("sauce_") ? "dip" : undefined);

/** Every surface word (for tests and translation coverage). */
export const SURFACE_WORDS = Object.values(W).map((w) => w[0]);
