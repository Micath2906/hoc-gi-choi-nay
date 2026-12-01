import { LessonItem, LessonPack, SubjectDefinition, TopicCatalogPack, TrainTrack, VisualMode } from '../types/schema';
import { synthesizeTrainTracksFromItems } from '../utils/validator';
import { buildUnifiedCartoonPrompt } from '../utils/cartoonArtEngine';
import {
  GRADE_4_ENGLISH_UNITS,
  GRADE_4_MATH_UNITS,
  GRADE_4_SCIENCE_UNITS
} from './grade4Packs';
import { VIETNAMESE_AND_LITERATURE_UNITS } from './vietnamesePacks';
import { GRADE_4_GRAMMAR_BY_UNIT } from './grammarCatalog';

export const GRADES_LIST: string[] = [
  'Lớp 1',
  'Lớp 2',
  'Lớp 3',
  'Lớp 4',
  'Lớp 5',
  'Lớp 6',
  'Lớp 7',
  'Lớp 8',
  'Lớp 9'
];

export const DEFAULT_SUBJECTS: SubjectDefinition[] = [
  {
    id: 'english',
    label: 'Tiếng Anh (Global Success 1–9)',
    shortLabel: 'Tiếng Anh',
    emoji: '🇬🇧',
    accentBg: '#FFD166',
    accentBorder: '#3B281E',
    badgeText: 'GLOBAL SUCCESS 1-9',
    defaultVisualMode: 'ai_cartoon',
    sampleTextbooks: [
      'Tiếng Anh 1 - Global Success',
      'Tiếng Anh 2 - Global Success',
      'Tiếng Anh 3 - Global Success',
      'Tiếng Anh 4 - Global Success',
      'Tiếng Anh 5 - Global Success',
      'Tiếng Anh 6 - Global Success',
      'Tiếng Anh 7 - Global Success',
      'Tiếng Anh 8 - Global Success',
      'Tiếng Anh 9 - Global Success'
    ],
    sampleBuckets: ['Danh từ (Noun)', 'Động từ (Verb)', 'Tính từ (Adjective)', 'Cụm từ (Phrase)']
  },
  {
    id: 'chemistry',
    label: 'Hóa học / KHTN (Kết nối tri thức 1–9)',
    shortLabel: 'Hóa / KHTN',
    emoji: '🧪',
    accentBg: '#7BDFF2',
    accentBorder: '#3B281E',
    badgeText: 'KẾT NỐI TRI THỨC 1-9',
    defaultVisualMode: 'formula_card',
    sampleTextbooks: [
      'TN&XH 1 - Kết nối tri thức với cuộc sống',
      'TN&XH 2 - Kết nối tri thức với cuộc sống',
      'TN&XH 3 - Kết nối tri thức với cuộc sống',
      'Khoa học 4 - Kết nối tri thức với cuộc sống',
      'Khoa học 5 - Kết nối tri thức với cuộc sống',
      'KHTN 6 - Kết nối tri thức với cuộc sống',
      'KHTN 7 - Kết nối tri thức với cuộc sống',
      'KHTN 8 - Kết nối tri thức với cuộc sống',
      'KHTN 9 - Kết nối tri thức với cuộc sống'
    ],
    sampleBuckets: ['Oxide', 'Acid', 'Base', 'Muối (Salt)', 'Chất & Vật liệu', 'Biến đổi chất']
  },
  {
    id: 'math',
    label: 'Toán học (Kết nối tri thức 1–9)',
    shortLabel: 'Toán học',
    emoji: '📐',
    accentBg: '#B2F7EF',
    accentBorder: '#3B281E',
    badgeText: 'KẾT NỐI TRI THỨC 1-9',
    defaultVisualMode: 'math_visual',
    sampleTextbooks: [
      'Toán 1 - Kết nối tri thức với cuộc sống',
      'Toán 2 - Kết nối tri thức với cuộc sống',
      'Toán 3 - Kết nối tri thức với cuộc sống',
      'Toán 4 - Kết nối tri thức với cuộc sống',
      'Toán 5 - Kết nối tri thức với cuộc sống',
      'Toán 6 - Kết nối tri thức với cuộc sống',
      'Toán 7 - Kết nối tri thức với cuộc sống',
      'Toán 8 - Kết nối tri thức với cuộc sống',
      'Toán 9 - Kết nối tri thức với cuộc sống'
    ],
    sampleBuckets: ['Số & Phép tính', 'Hình học & Đo lường', 'Đại số & Hằng đẳng thức', 'Hệ thức & Lượng giác']
  },
  {
    id: 'vietnamese',
    label: 'Tiếng Việt (1–5) & Ngữ văn (6–9) - Kết nối tri thức',
    shortLabel: 'Tiếng Việt / Ngữ văn',
    emoji: '📖',
    accentBg: '#FFD6A5',
    accentBorder: '#3B281E',
    badgeText: 'KẾT NỐI TRI THỨC 1-9',
    defaultVisualMode: 'ai_cartoon',
    sampleTextbooks: [
      'Tiếng Việt 1 - Kết nối tri thức với cuộc sống',
      'Tiếng Việt 2 - Kết nối tri thức với cuộc sống',
      'Tiếng Việt 3 - Kết nối tri thức với cuộc sống',
      'Tiếng Việt 4 - Kết nối tri thức với cuộc sống',
      'Tiếng Việt 5 - Kết nối tri thức với cuộc sống',
      'Ngữ văn 6 - Kết nối tri thức với cuộc sống',
      'Ngữ văn 7 - Kết nối tri thức với cuộc sống',
      'Ngữ văn 8 - Kết nối tri thức với cuộc sống',
      'Ngữ văn 9 - Kết nối tri thức với cuộc sống'
    ],
    sampleBuckets: ['Từ vựng & Nghĩa', 'Biện pháp tu từ', 'Chính tả & Ngữ âm', 'Ngữ pháp & Câu', 'Thể loại Văn học']
  }
];

type CompactItemSeed = [
  primary: string,
  secondary: string,
  bucket: string,
  badge: string,
  hint: string,
  distractors: [string, string, string]
];

interface UnitSeed {
  id: string;
  subject: 'english' | 'chemistry' | 'math' | 'vietnamese';
  gradeNum: number;
  unitName: string;
  description: string;
  items: CompactItemSeed[];
  tracks?: TrainTrack[];
}

function buildUnitCatalogPack(seed: UnitSeed): TopicCatalogPack {
  const gradeLabel = `Lớp ${seed.gradeNum}`;
  let textbook = '';
  let mode: VisualMode = 'ai_cartoon';

  if (seed.subject === 'english') {
    textbook = `Tiếng Anh ${seed.gradeNum} - Global Success`;
    mode = 'ai_cartoon';
  } else if (seed.subject === 'chemistry') {
    if (seed.gradeNum <= 3) textbook = `TN&XH ${seed.gradeNum} - Kết nối tri thức với cuộc sống`;
    else if (seed.gradeNum <= 5) textbook = `Khoa học ${seed.gradeNum} - Kết nối tri thức với cuộc sống`;
    else textbook = `KHTN ${seed.gradeNum} - Kết nối tri thức với cuộc sống`;
    mode = 'formula_card';
  } else if (seed.subject === 'vietnamese') {
    textbook =
      seed.gradeNum <= 5
        ? `Tiếng Việt ${seed.gradeNum} - Kết nối tri thức với cuộc sống`
        : `Ngữ văn ${seed.gradeNum} - Kết nối tri thức với cuộc sống`;
    mode = 'ai_cartoon';
  } else {
    textbook = `Toán ${seed.gradeNum} - Kết nối tri thức với cuộc sống`;
    mode = 'math_visual';
  }

  const lessonItems: LessonItem[] = seed.items.map((row, idx) => ({
    id: `${seed.id}_it${idx + 1}`,
    primary_label: row[0],
    secondary_label: row[1],
    jar_bucket: row[2],
    visual: {
      mode,
      prompt: buildUnifiedCartoonPrompt(row[0], row[1]),
      fallback_emoji_or_badge: row[3]
    },
    detail_hint: row[4],
    pop_distractors: row[5]
  }));

  const trainTracks: TrainTrack[] =
    seed.tracks && seed.tracks.length > 0
      ? seed.tracks
      : synthesizeTrainTracksFromItems(lessonItems, seed.unitName);

  return {
    topic_id: seed.id,
    subject: seed.subject,
    topic_title: seed.unitName,
    grade_or_age: gradeLabel,
    textbook,
    unit_or_topic: seed.unitName,
    description: seed.description,
    items: lessonItems,
    train_tracks: trainTracks
  };
}

const ALL_UNIT_SEEDS: UnitSeed[] = [
  // ==========================================================================
  // 1. TIẾNG ANH - GLOBAL SUCCESS (LỚP 1 -> LỚP 9, TÁCH RIÊNG TỪNG UNIT)
  // ==========================================================================
  // --- LỚP 1 ---
  {
    id: 'eng_g1_u1',
    subject: 'english',
    gradeNum: 1,
    unitName: 'Unit 1: In the School Playground',
    description: 'Từ vựng âm B (ball, bike, book, Bill) ở sân trường.',
    items: [
      ['ball', 'quả bóng', 'Đồ chơi (Toys)', '⚽', '"Ball" bắt đầu bằng âm /b/, là quả bóng đá ở sân chơi.', ['book', 'bike', 'bell']],
      ['bike', 'xe đạp', 'Đồ chơi (Toys)', '🚲', '"Bike" là chiếc xe đạp nhỏ (âm /b/).', ['ball', 'bag', 'bird']],
      ['book', 'quyển sách', 'Đồ dùng (School)', '📕', '"Book" là quyển sách đọc bài.', ['ball', 'pen', 'box']],
      ['boy', 'cậu bé', 'Con người (People)', '👦', '"Boy" chỉ một cậu bé/bạn nam.', ['toy', 'girl', 'baby']]
    ]
  },
  {
    id: 'eng_g1_u2',
    subject: 'english',
    gradeNum: 1,
    unitName: 'Unit 2: In the Dining Room',
    description: 'Từ vựng âm C (cake, car, cat, cup) trong phòng ăn.',
    items: [
      ['cake', 'bánh ngọt', 'Đồ ăn (Food)', '🍰', '"Cake" là chiếc bánh ngọt tráng miệng.', ['cup', 'car', 'cat']],
      ['cup', 'cái tách / cốc', 'Đồ ăn (Food)', '☕', '"Cup" là chiếc tách uống trà hoặc sữa.', ['cake', 'cap', 'can']],
      ['cat', 'con mèo', 'Đồ chơi & Vật nuôi', '🐱', '"Cat" là chú mèo con trong nhà.', ['car', 'dog', 'cow']],
      ['car', 'xe ô tô đồ chơi', 'Đồ chơi & Vật nuôi', '🚗', '"Car" là chiếc xe hơi nhỏ.', ['cat', 'bus', 'cup']]
    ]
  },
  {
    id: 'eng_g1_u3',
    subject: 'english',
    gradeNum: 1,
    unitName: 'Unit 3: At the Street Market',
    description: 'Từ vựng âm A (apple, bag, can, hat) ở khu chợ phố.',
    items: [
      ['apple', 'quả táo', 'Trái cây (Fruit)', '🍎', '"Apple" là quả táo đỏ ở sạp trái cây.', ['banana', 'orange', 'ant']],
      ['banana', 'quả chuối', 'Trái cây (Fruit)', '🍌', '"Banana" là quả chuối chín vàng.', ['apple', 'mango', 'bag']],
      ['bag', 'cái túi xách', 'Đồ vật (Objects)', '👜', '"Bag" là chiếc túi đựng đồ đi chợ.', ['hat', 'box', 'book']],
      ['hat', 'cái mũ', 'Đồ vật (Objects)', '👒', '"Hat" là chiếc mũ đội đầu che nắng.', ['bag', 'cat', 'mat']]
    ]
  },

  // --- LỚP 2 ---
  {
    id: 'eng_g2_u1',
    subject: 'english',
    gradeNum: 2,
    unitName: 'Unit 1: At My Birthday Party',
    description: 'Từ vựng bữa tiệc sinh nhật âm P (pasta, pizza, popcorn).',
    items: [
      ['pizza', 'bánh pi-da', 'Món ăn tiệc (Party Food)', '🍕', '"Pizza" là món bánh nướng phô mai trong bữa tiệc.', ['pasta', 'popcorn', 'potato']],
      ['pasta', 'mì Ý', 'Món ăn tiệc (Party Food)', '🍝', '"Pasta" là món mì sợi Ý sốt cà chua.', ['pizza', 'popcorn', 'peach']],
      ['popcorn', 'bắp rang bơ', 'Món ăn tiệc (Party Food)', '🍿', '"Popcorn" là món bỏng ngô giòn thơm.', ['pizza', 'peanut', 'candy']],
      ['balloon', 'bóng bay trang trí', 'Đồ trang trí (Decor)', '🎈', '"Balloon" là quả bóng bay nhiều màu trang trí tiệc.', ['present', 'candle', 'ribbon']]
    ]
  },
  {
    id: 'eng_g2_u2',
    subject: 'english',
    gradeNum: 2,
    unitName: 'Unit 2: In the Backyard',
    description: 'Hoạt động ở sân sau âm K (kite, bike, kitten).',
    items: [
      ['kite', 'con diều', 'Đồ chơi sân sau', '🪁', '"Kite" là cánh diều thả bay trên bầu trời.', ['bike', 'ball', 'key']],
      ['kitten', 'mèo con', 'Thú cưng (Pets)', '🐈', '"Kitten" là chú mèo con nhỏ nhắn.', ['puppy', 'rabbit', 'duck']],
      ['puppy', 'cún con', 'Thú cưng (Pets)', '🐕', '"Puppy" là chú chó con tinh nghịch.', ['kitten', 'parrot', 'pony']],
      ['fly a kite', 'thả diều', 'Hoạt động (Actions)', '🌬️', '"Fly a kite" là hoạt động thả diều ở sân sau.', ['ride a bike', 'play tag', 'climb a tree']]
    ]
  },
  {
    id: 'eng_g2_u3',
    subject: 'english',
    gradeNum: 2,
    unitName: 'Unit 3: At the Seaside',
    description: 'Cảnh vật bãi biển âm S (sail, sand, sea).',
    items: [
      ['sail', 'cánh buồm', 'Bãi biển (Seaside)', '⛵', '"Sail" là cánh buồm trên mặt biển.', ['sand', 'sea', 'sun']],
      ['sand', 'bãi cát', 'Bãi biển (Seaside)', '🏖️', '"Sand" là bãi cát vàng ven biển.', ['sail', 'sea', 'shell']],
      ['sea', 'biển cả', 'Bãi biển (Seaside)', '🌊', '"Sea" là vùng nước biển xanh mênh mông.', ['sand', 'sky', 'star']],
      ['swim', 'bơi lội', 'Hoạt động biển', '🏊', '"Swim" là hoạt động bơi dưới biển.', ['run', 'jump', 'walk']]
    ]
  },

  // --- LỚP 3 ---
  {
    id: 'eng_g3_u1',
    subject: 'english',
    gradeNum: 3,
    unitName: 'Unit 1: Hello & Greetings',
    description: 'Lời chào hỏi, giới thiệu tên và hỏi thăm sức khỏe.',
    items: [
      ['hello', 'xin chào', 'Lời chào (Greetings)', '👋', '"Hello" hoặc "Hi" dùng để chào bạn bè.', ['goodbye', 'thank you', 'sorry']],
      ['goodbye', 'tạm biệt', 'Lời chào (Greetings)', '🫡', '"Goodbye" hoặc "Bye" dùng khi chào tạm biệt.', ['hello', 'welcome', 'please']],
      ['fine', 'khỏe, tốt', 'Trạng thái (Feelings)', '😊', '"I’m fine, thank you" nghĩa là mình khỏe, cảm ơn bạn.', ['five', 'find', 'tired']],
      ['nice to meet you', 'rất vui được gặp bạn', 'Mẫu câu giao tiếp', '🤝', 'Dùng khi lần đầu làm quen với một người bạn mới.', ['see you later', 'how old are you', 'what is this']]
    ]
  },
  {
    id: 'eng_g3_u7',
    subject: 'english',
    gradeNum: 3,
    unitName: 'Unit 7: Classroom Instructions',
    description: 'Các hiệu lệnh giao tiếp của thầy cô và học sinh trong lớp học.',
    items: [
      ['open your book', 'mở sách ra', 'Hiệu lệnh học tập', '📖', '"Open your book" là yêu cầu mở sách khi bắt đầu bài.', ['close your book', 'stand up', 'sit down']],
      ['close your book', 'gấp sách lại', 'Hiệu lệnh học tập', '📕', '"Close your book" là gấp sách lại khi kiểm tra bài.', ['open your book', 'come in', 'go out']],
      ['stand up', 'đứng lên', 'Hiệu lệnh vận động', '🧍', '"Stand up" là đứng dậy chào thầy cô.', ['sit down', 'hands up', 'be quiet']],
      ['sit down', 'ngồi xuống', 'Hiệu lệnh vận động', '🪑', '"Sit down, please" là mời ngồi xuống ghế.', ['stand up', 'come here', 'look at']]
    ]
  },
  {
    id: 'eng_g3_u8',
    subject: 'english',
    gradeNum: 3,
    unitName: 'Unit 8: My School Things',
    description: 'Đồ dùng học tập trong cặp sách của học sinh Lớp 3.',
    items: [
      ['ruler', 'thước kẻ', 'Đồ dùng (Stationery)', '📏', '"Ruler" dùng để kẻ đường thẳng.', ['rubber', 'pencil', 'crayon']],
      ['rubber', 'cục tẩy (gôm)', 'Đồ dùng (Stationery)', '🧼', '"Rubber" (eraser) dùng để xóa vết bút chì.', ['ruler', 'ribbon', 'radio']],
      ['pencil case', 'hộp đựng bút', 'Đồ đựng (Bags & Cases)', '🧰', '"Pencil case" là hộp/túi đựng bút thước.', ['school bag', 'notebook', 'bookcase']],
      ['school bag', 'cặp sách đi học', 'Đồ đựng (Bags & Cases)', '🎒', '"School bag" là chiếc cặp/ba lô đeo đi học.', ['pencil case', 'handbag', 'lunch box']]
    ]
  },

  // --- LỚP 4 (TRỌN BỘ 20 UNITS GLOBAL SUCCESS - 12 TỪ VỰNG / UNIT) ---
  ...GRADE_4_ENGLISH_UNITS,

  // --- LỚP 5 ---
  {
    id: 'eng_g5_u1',
    subject: 'english',
    gradeNum: 5,
    unitName: 'Unit 1: All About Me!',
    description: 'Thông tin cá nhân, lớp học, nơi sống ở thành phố hay nông thôn và sở thích.',
    items: [
      ['dolphin', 'cá heo (con vật yêu thích)', 'Sở thích cá nhân', '🐬', '"My favourite animal is a dolphin" — Cá heo thông minh.', ['panda', 'peacock', 'giraffe']],
      ['table tennis', 'môn bóng bàn', 'Sở thích cá nhân', '🏓', '"Table tennis" là môn thể thao đánh bóng trên bàn.', ['badminton', 'volleyball', 'baseball']],
      ['city', 'thành phố', 'Nơi sinh sống', '🏙️', '"I live in the city" — Sống ở thành phố nhộn nhịp.', ['countryside', 'village', 'mountain']],
      ['countryside', 'vùng nông thôn', 'Nơi sinh sống', '🏡', '"I live in the countryside" — Sống ở vùng quê yên bình.', ['city', 'town', 'island']]
    ]
  },
  {
    id: 'eng_g5_u4',
    subject: 'english',
    gradeNum: 5,
    unitName: 'Unit 4: Our Free-Time Activities',
    description: 'Các hoạt động giải trí cuối tuần và trạng từ chỉ tần suất (always, usually, often, sometimes).',
    items: [
      ['play the violin', 'chơi đàn vĩ cầm', 'Hoạt động trong nhà', '🎻', '"Play the violin" là kéo đàn vi-ô-lông.', ['play the drums', 'surf the Internet', 'watch cartoons']],
      ['surf the Internet', 'lướt mạng Internet', 'Hoạt động trong nhà', '🌐', '"Surf the Internet" dùng để tra cứu thông tin học tập.', ['send an email', 'play games', 'listen to radio']],
      ['water the flowers', 'tưới hoa', 'Hoạt động ngoài trời', '🚿', '"Water the flowers" là tưới nước chăm sóc chậu hoa.', ['plant trees', 'pick apples', 'cut the grass']],
      ['go for a walk', 'đi dạo bộ', 'Hoạt động ngoài trời', '🚶', '"Go for a walk" là đi bộ thư giãn trong công viên.', ['go shopping', 'go swimming', 'go camping']]
    ]
  },
  {
    id: 'eng_g5_u5',
    subject: 'english',
    gradeNum: 5,
    unitName: 'Unit 5: My Future Job',
    description: 'Nghề nghiệp mơ ước trong tương lai và lý do chọn nghề (Why would you like to be...?).',
    items: [
      ['firefighter', 'lính cứu hỏa', 'Nghề nghiệp (Jobs)', '🧑‍🚒', '"Firefighter" dập lửa và cứu người khỏi đám cháy.', ['policeman', 'pilot', 'soldier']],
      ['gardener', 'người làm vườn', 'Nghề nghiệp (Jobs)', '🧑‍🌾', '"Gardener" chăm sóc cây cảnh và vườn hoa.', ['farmer', 'florist', 'vet']],
      ['reporter', 'phóng viên thời sự', 'Nghề nghiệp (Jobs)', '🎤', '"Reporter" đưa tin tức trên truyền hình.', ['writer', 'photographer', 'actor']],
      ['write stories', 'viết truyện thiếu nhi', 'Nhiệm vụ nghề (Duties)', '✍️', '"Write stories" là công việc của nhà văn (writer).', ['teach children', 'grow flowers', 'report news']]
    ]
  },

  // --- LỚP 6 ---
  {
    id: 'eng_g6_u1',
    subject: 'english',
    gradeNum: 6,
    unitName: 'Unit 1: My New School',
    description: 'Dụng cụ học tập cấp THCS (compass, calculator), môn học và sự kết hợp động từ play/do/have/study.',
    items: [
      ['calculator', 'máy tính bỏ túi', 'Dụng cụ học tập', '🧮', '"Calculator" là máy tính cầm tay dùng trong giờ Toán.', ['compass', 'computer', 'calendar']],
      ['compass', 'com-pa vẽ hình tròn', 'Dụng cụ học tập', '🧭', '"Compass" dùng để quay đường tròn trong môn Hình học.', ['calculator', 'ruler', 'protractor']],
      ['boarding school', 'trường nội trú', 'Trường & Hoạt động', '🏫', '"Boarding school" là trường học sinh ăn ở nội trú tại trường.', ['international school', 'primary school', 'kindergarten']],
      ['do judo', 'tập võ nhu đạo (Judo)', 'Trường & Hoạt động', '🥋', 'Với môn võ thuật/thể dục cá nhân ta dùng động từ "DO": do judo, do karate.', ['play judo', 'have judo', 'study judo']]
    ]
  },
  {
    id: 'eng_g6_u2',
    subject: 'english',
    gradeNum: 6,
    unitName: 'Unit 2: My House',
    description: 'Các kiểu nhà (town house, country house), phòng ốc và đồ nội thất cùng giới từ chỉ vị trí.',
    items: [
      ['wardrobe', 'tủ quần áo đứng', 'Nội thất phòng ngủ', '🚪', '"Wardrobe" là tủ lớn treo quần áo trong phòng ngủ.', ['chest of drawers', 'bookshelf', 'cupboard']],
      ['chest of drawers', 'tủ có nhiều ngăn kéo', 'Nội thất phòng ngủ', '🗄️', '"Chest of drawers" là tủ thấp gồm nhiều ngăn kéo.', ['wardrobe', 'nightstand', 'dressing table']],
      ['dishwasher', 'máy rửa bát đĩa', 'Thiết bị nhà bếp', '🍽️', '"Dishwasher" là máy rửa bát tự động trong bếp.', ['washing machine', 'microwave', 'refrigerator']],
      ['sink', 'bồn rửa bát / rửa mặt', 'Thiết bị nhà bếp', '🚰', '"Sink" là chậu/bồn có vòi nước để rửa bát hoặc rửa tay.', ['stove', 'oven', 'kettle']]
    ]
  },
  {
    id: 'eng_g6_u3',
    subject: 'english',
    gradeNum: 6,
    unitName: 'Unit 3: My Friends',
    description: 'Tính từ miêu tả ngoại hình, tính cách bạn bè và thì Hiện tại tiếp diễn.',
    items: [
      ['creative', 'sáng tạo, giàu ý tưởng', 'Tính cách (Personality)', '💡', '"Creative" chỉ người có nhiều ý tưởng mới mẻ trong nghệ thuật, khoa học.', ['careful', 'clever', 'curious']],
      ['confident', 'tự tin', 'Tính cách (Personality)', '😎', '"Confident" chỉ người tự tin khi giao tiếp và thuyết trình.', ['shy', 'nervous', 'quiet']],
      ['hard-working', 'chăm chỉ, siêng năng', 'Tính cách (Personality)', '🐝', '"Hard-working" trái nghĩa với lazy (lười biếng).', ['lazy', 'talkative', 'funny']],
      ['caring', 'chu đáo, biết quan tâm', 'Tính cách (Personality)', '💝', '"Caring" chỉ người luôn yêu thương, giúp đỡ mọi người xung quanh.', ['selfish', 'strict', 'serious']]
    ]
  },

  // --- LỚP 7 ---
  {
    id: 'eng_g7_u1',
    subject: 'english',
    gradeNum: 7,
    unitName: 'Unit 1: Hobbies',
    description: 'Các sở thích thú vị (making models, gardening, horse riding) và cấu trúc Verbs of liking + V-ing.',
    items: [
      ['making models', 'làm mô hình lắp ghép', 'Sở thích khéo tay', '✈️', '"Making models" là lắp ráp mô hình máy bay, xe hơi, nhà cửa.', ['making pottery', 'collecting coins', 'building dollhouses']],
      ['building dollhouses', 'xây nhà búp bê mini', 'Sở thích khéo tay', '🏠', '"Building dollhouses" dùng bìa cứng và keo để dựng mô hình nhà búp bê.', ['making models', 'playing board games', 'painting']],
      ['gardening', 'làm vườn, trồng cây', 'Sở thích ngoài trời', '🪴', '"Gardening" giúp gần gũi thiên nhiên và rèn tính kiên nhẫn.', ['horse riding', 'camping', 'jogging']],
      ['horse riding', 'môn cưỡi ngựa', 'Sở thích ngoài trời', '🐎', '"Horse riding" là môn thể thao cưỡi ngựa.', ['cycling', 'skateboarding', 'surfing']]
    ]
  },
  {
    id: 'eng_g7_u2',
    subject: 'english',
    gradeNum: 7,
    unitName: 'Unit 2: Healthy Living',
    description: 'Các vấn đề sức khỏe thường gặp (sunburn, chapped lips, acne) và thói quen ăn uống lành mạnh.',
    items: [
      ['chapped lips', 'môi nứt nẻ', 'Vấn đề sức khỏe', '💄', '"Chapped lips" thường gặp vào mùa đông hanh khô (cần dùng lip balm).', ['sunburn', 'acne', 'toothache']],
      ['sunburn', 'cháy nắng đỏ da', 'Vấn đề sức khỏe', '☀️', '"Sunburn" xảy ra khi phơi nắng lâu mà không thoa kem chống nắng (suncream).', ['headache', 'flu', 'allergy']],
      ['coloured vegetables', 'rau củ nhiều màu sắc', 'Dinh dưỡng tốt', '🥕', 'Rau củ màu đỏ, cam, xanh đậm chứa nhiều vitamin A và C tốt cho mắt, da.', ['fast food', 'soft drinks', 'junk food']],
      ['tofu', 'đậu phụ (giàu đạm thực vật)', 'Dinh dưỡng tốt', '🧈', '"Tofu" làm từ đậu nành, giàu protein thực vật và ít chất béo xấu.', ['fried chicken', 'butter', 'sausage']]
    ]
  },
  {
    id: 'eng_g7_u3',
    subject: 'english',
    gradeNum: 7,
    unitName: 'Unit 3: Community Service',
    description: 'Các hoạt động tình nguyện phục vụ cộng đồng (donate books, tutor children, nursing home) và thì Quá khứ đơn.',
    items: [
      ['donate', 'quyên góp, hiến tặng', 'Hoạt động thiện nguyện', '🎁', '"Donate books / clothes / blood" là quyên góp sách, quần áo cho người cần.', ['exchange', 'borrow', 'collect']],
      ['tutor', 'dạy kèm (cho trẻ em nhỏ)', 'Hoạt động thiện nguyện', '👩‍🏫', '"Tutor primary students" là hướng dẫn, dạy kèm học tập cho các em nhỏ.', ['learn', 'examine', 'compete']],
      ['nursing home', 'viện dưỡng lão', 'Cộng đồng (Places)', '🏡', '"Nursing home" là nơi chăm sóc các cụ già neo đơn hoặc cao tuổi.', ['orphanage', 'hospital', 'shelter']],
      ['homeless people', 'người vô gia cư', 'Cộng đồng (People)', '🤝', '"Homeless people" là những người không có nhà ở, cần sự sẻ chia của cộng đồng.', ['elderly people', 'disabled people', 'volunteers']]
    ]
  },

  // --- LỚP 8 ---
  {
    id: 'eng_g8_u1',
    subject: 'english',
    gradeNum: 8,
    unitName: 'Unit 1: Leisure Time',
    description: 'Các hoạt động giải trí (DIY, origami, knitting, messaging) và cụm từ chỉ sự yêu thích (be fond of / keen on / into).',
    items: [
      ['origami', 'nghệ thuật gấp giấy Nhật Bản', 'Thủ công (Crafts & DIY)', '🦢', '"Origami" là nghệ thuật gấp giấy tạo hình hạc, hoa mà không dùng kéo hay keo.', ['knitting', 'pottery', 'embroidery']],
      ['knitting kit', 'bộ dụng cụ đan len', 'Thủ công (Crafts & DIY)', '🧶', '"Knitting kit" gồm cuộn len và que đan để tự đan khăn, áo.', ['sewing machine', 'paint brush', 'puzzle']],
      ['be keen on', 'rất thích, say mê (+ V-ing)', 'Cụm từ yêu thích', '❤️', '"Be keen on / be fond of / be into + V-ing" đồng nghĩa với rất yêu thích làm gì.', ['be tired of', 'be afraid of', 'be bored with']],
      ['hang out', 'đi chơi cùng bạn bè', 'Hoạt động xã hội', '👫', '"Hang out with friends" là đi dạo, trò chuyện giải trí cùng nhóm bạn.', ['stay indoors', 'log on', 'work out']]
    ]
  },
  {
    id: 'eng_g8_u2',
    subject: 'english',
    gradeNum: 8,
    unitName: 'Unit 2: Life in the Countryside',
    description: 'Từ vựng đồng quê, mùa gặt (harvest, picturesque, hospitable, orchard) và so sánh hơn của trạng từ.',
    items: [
      ['harvest', 'thu hoạch, gặt hái', 'Động từ (Verb)', '🌾', '"Harvest time" là mùa gặt lúa nhộn nhịp ở nông thôn.', ['plough', 'herd', 'unload']],
      ['picturesque', 'đẹp như tranh vẽ', 'Tính từ (Adjective)', '🏞️', '"Picturesque" miêu tả cảnh làng quê thơ mộng.', ['hospitable', 'vast', 'peaceful']],
      ['hospitable', 'hiếu khách, nồng hậu', 'Tính từ (Adjective)', '🍵', '"Hospitable" chỉ tấm lòng mến khách của người dân quê.', ['hostile', 'hospital', 'humorous']],
      ['orchard', 'vườn cây ăn quả', 'Danh từ (Noun)', '🍊', '"Orchard" là khu vườn trồng cây ăn trái (vải, nhãn, cam...).', ['paddy field', 'pasture', 'canal']]
    ]
  },
  {
    id: 'eng_g8_u3',
    subject: 'english',
    gradeNum: 8,
    unitName: 'Unit 3: Teenagers',
    description: 'Đời sống học đường tuổi thiếu niên (school clubs, peer pressure, forum, bully) và câu ghép với liên từ.',
    items: [
      ['peer pressure', 'áp lực đồng trang lứa', 'Tâm lý tuổi teen', '😰', '"Peer pressure" là áp lực tâm lý khi so sánh bản thân với bạn bè cùng lứa.', ['exam stress', 'parental expectation', 'cyberbullying']],
      ['forum', 'diễn đàn trực tuyến', 'Truyền thông & CLB', '💬', '"School forum" là diễn đàn để học sinh trao đổi, thảo luận các chủ đề học tập.', ['account', 'notification', 'password']],
      ['concentrate', 'tập trung (+ on)', 'Kỹ năng học tập', '🎯', '"Concentrate on" = "Focus on": tập trung cao độ vào bài học.', ['connect', 'communicate', 'participate']],
      ['user-friendly', 'thân thiện, dễ sử dụng', 'Tính từ mô tả', '👍', '"User-friendly website" là trang web có giao diện trực quan, dễ dùng.', ['stressful', 'competitive', 'active']]
    ]
  },

  // --- LỚP 9 ---
  {
    id: 'eng_g9_u1',
    subject: 'english',
    gradeNum: 9,
    unitName: 'Unit 1: Local Community',
    description: 'Làng nghề truyền thống, nghệ nhân (artisan, pottery, preserve, pass down) và cấu trúc Wh- + to-V.',
    items: [
      ['artisan', 'nghệ nhân thủ công', 'Danh từ (Noun)', '🧑‍🎨', '"Artisan" chỉ người thợ lành nghề làm đồ thủ công truyền thống.', ['architect', 'electrician', 'collector']],
      ['pottery', 'đồ gốm sứ', 'Danh từ (Noun)', '🏺', '"Pottery" là sản phẩm gốm sứ như gốm Bát Tràng.', ['handicraft', 'speciality', 'fragrance']],
      ['preserve', 'bảo tồn, giữ gìn', 'Động từ (Verb)', '🛡️', '"Preserve cultural heritage" là bảo tồn di sản văn hóa.', ['shorten', 'remind', 'consume']],
      ['pass down', 'truyền nghề cho đời sau', 'Cụm động từ (Phrasal Verb)', '📜', '"Pass down" là truyền lại bí quyết nghề cho thế hệ trẻ.', ['look around', 'come back', 'run out of']]
    ]
  },
  {
    id: 'eng_g9_u2',
    subject: 'english',
    gradeNum: 9,
    unitName: 'Unit 2: City Life',
    description: 'Đời sống đô thị hiện đại (concrete jungle, bustling, metro, congestion) và so sánh kép (The more..., the more...).',
    items: [
      ['concrete jungle', 'rừng bê tông (đô thị dày đặc cao ốc)', 'Đô thị (City Nouns)', '🏢', '"Concrete jungle" ví thành phố có quá nhiều tòa nhà cao tầng san sát.', ['downtown', 'sky train', 'public amenity']],
      ['traffic congestion', 'ùn tắc giao thông', 'Đô thị (City Nouns)', '🚦', '"Traffic congestion" = "traffic jam": tình trạng kẹt xe giờ cao điểm.', ['rush hour', 'construction site', 'underground']],
      ['bustling', 'nhộn nhịp, hối hả', 'Tính từ đô thị', '🚕', '"Bustling city" miêu tả thành phố đông đúc, tràn đầy năng lượng.', ['pricy', 'livable', 'polluted']],
      ['get around', 'di chuyển, đi lại quanh thành phố', 'Cụm động từ (Phrasal Verb)', '🚇', '"Get around by metro" là di chuyển quanh thành phố bằng tàu điện.', ['carry out', 'come down with', 'hang out with']]
    ]
  },
  {
    id: 'eng_g9_u3',
    subject: 'english',
    gradeNum: 9,
    unitName: 'Unit 3: Healthy Living for Teens',
    description: 'Cân bằng sức khỏe thể chất & tinh thần tuổi teen (well-balanced, priority, counsellor, optimistic).',
    items: [
      ['well-balanced', 'cân bằng, hợp lý', 'Tính từ (Adjective)', '⚖️', '"A well-balanced diet / life" là chế độ ăn hoặc lối sống cân bằng giữa học và nghỉ.', ['stressed out', 'fattening', 'distracted']],
      ['optimistic', 'lạc quan, tích cực', 'Tính từ (Adjective)', '🌟', '"Optimistic" trái nghĩa với pessimistic (bi quan).', ['anxious', 'pessimistic', 'urgent']],
      ['priority', 'sự ưu tiên hàng đầu', 'Danh từ & Động từ', '🥇', '"Give priority to" là dành sự ưu tiên cho việc quan trọng nhất.', ['schedule', 'deadline', 'distraction']],
      ['counsellor', 'cố vấn tâm lý học đường', 'Danh từ & Động từ', '🧑‍⚕️', '"School counsellor" là chuyên gia tư vấn tâm lý và học tập cho học sinh.', ['instructor', 'examiner', 'artisan']]
    ]
  },

  // ==========================================================================
  // 2. HÓA HỌC / KHTN - KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (LỚP 1 -> LỚP 9, TỪNG UNIT)
  // ==========================================================================
  // --- LỚP 1 ---
  {
    id: 'chem_g1_u1',
    subject: 'chemistry',
    gradeNum: 1,
    unitName: 'Unit 1: Vật liệu làm đồ dùng trong gia đình',
    description: 'Nhận biết vật liệu Gỗ, Thủy tinh, Kim loại, Nhựa quanh ngôi nhà của em (TN&XH 1).',
    items: [
      ['Gỗ', 'Làm bàn ghế, tủ sách, cửa gỗ', 'Vật liệu tự nhiên', '🪵', 'Gỗ lấy từ thân cây, cứng và bền.', ['Thổi bóng bay', 'Làm nước uống', 'Nấu thành canh']],
      ['Thủy tinh', 'Trong suốt, dễ vỡ (làm cốc, kính)', 'Vật liệu nhân tạo', '🥛', 'Thủy tinh trong suốt nhưng dễ vỡ khi đánh rơi.', ['Mềm như vải bông', 'Co giãn như dây thun', 'Không bao giờ vỡ']],
      ['Kim loại', 'Cứng, chịu nóng (làm xoong nồi, thìa)', 'Vật liệu nhân tạo', '🍲', 'Kim loại dẫn nhiệt tốt nên dùng làm nồi đun nấu.', ['Thấm nước mưa', 'Làm từ giấy báo', 'Mềm như đất sét']],
      ['Vải sợi', 'Mềm mại (may quần áo, rèm cửa, khăn)', 'Vật liệu tự nhiên', '👕', 'Vải sợi mềm và thấm mồ hôi tốt dùng để may trang phục.', ['Cứng như sắt', 'Dùng làm lưỡi dao', 'Trong suốt như kính']]
    ]
  },
  {
    id: 'chem_g1_u2',
    subject: 'chemistry',
    gradeNum: 1,
    unitName: 'Unit 2: Nước sạch & Không khí quanh em',
    description: 'Vai trò của Nước sạch và Không khí trong lành đối với con người, cây cối và con vật.',
    items: [
      ['Nước uống đun sôi', 'Chất lỏng sạch giải khát cho cơ thể', 'Nước & Sự sống', '💧', 'Uống nước đun sôi để nguội giúp phòng tránh đau bụng.', ['Nước ao hồ đục', 'Nước xả xà phòng', 'Nước cống rãnh']],
      ['Không khí trong lành', 'Cần cho con người và động thực vật thở', 'Không khí & Hô hấp', '🌬️', 'Cây xanh giúp bầu không khí quanh công viên luôn mát mẻ, trong lành.', ['Khói xe máy đen', 'Mùi rác thải', 'Khói đốt rơm rạ']],
      ['Nước mưa tưới cây', 'Giúp cây cối đâm chồi và xanh tốt', 'Nước & Sự sống', '🌧️', 'Cây cối cần nước mỗi ngày để hút chất dinh dưỡng từ đất.', ['Làm cây khô héo', 'Đóng thành bàn gỗ', 'Thắp sáng bóng đèn']],
      ['Gió mát tự nhiên', 'Là dòng không khí chuyển động', 'Không khí & Hô hấp', '🍃', 'Khi không khí chuyển động tạo thành làn gió mát làm quay chong chóng.', ['Là tảng đá đứng yên', 'Là thanh sắt nóng', 'Là mảnh thủy tinh']]
    ]
  },

  // --- LỚP 2 ---
  {
    id: 'chem_g2_u1',
    subject: 'chemistry',
    gradeNum: 2,
    unitName: 'Unit 1: Nhận biết Chất ở Thể Rắn',
    description: 'Đặc điểm của các vật thể ở Thể rắn (có hình dạng cố định, cầm nắm được).',
    items: [
      ['Viên gạch / Hòn đá', 'Thể rắn — Có hình dạng cố định, cứng chắc', 'Vật thể Rắn', '🧱', 'Viên gạch để ở đâu cũng giữ nguyên hình khối chữ nhật của nó.', ['Chảy tràn ra bàn', 'Bay lơ lửng trong phòng', 'Không nhìn thấy được']],
      ['Chiếc bút chì gỗ', 'Thể rắn — Giữ nguyên hình dạng khi đặt vào hộp', 'Vật thể Rắn', '✏️', 'Bút chì là vật thể rắn giúp em cầm viết chữ.', ['Thể khí trong bóng', 'Thể lỏng trong chai', 'Hơi nước sôi']],
      ['Hạt muối / Hạt đường', 'Thể rắn dạng hạt tinh thể nhỏ', 'Hạt chất Rắn', '🧂', 'Mỗi hạt muối, hạt đường tuy nhỏ nhưng đều có hình dạng rắn xác định.', ['Là chất khí không màu', 'Là hơi thở', 'Là ánh sáng']],
      ['Thanh sắt / Thìa inox', 'Thể rắn bằng kim loại bền chắc', 'Vật thể Rắn', '🥄', 'Thìa inox ở thể rắn, không bị chảy loãng ở nhiệt độ phòng.', ['Là chất lỏng', 'Là khói bếp', 'Là mây trên trời']]
    ]
  },
  {
    id: 'chem_g2_u2',
    subject: 'chemistry',
    gradeNum: 2,
    unitName: 'Unit 2: Nhận biết Chất ở Thể Lỏng và Thể Khí',
    description: 'Phân biệt chất ở Thể lỏng (chảy được, theo hình vật chứa) và Thể khí (lan tỏa khắp nơi).',
    items: [
      ['Nước lọc / Sữa tươi', 'Thể lỏng — Chảy được, có hình dạng của cốc chứa', 'Thể Lỏng (Liquid)', '🥛', 'Rót sữa vào cốc tròn hay chai vuông thì sữa đổi hình dạng theo vật chứa đó.', ['Có hình khối cố định như gạch', 'Bay mất ngay khi chạm tay', 'Cứng như gỗ']],
      ['Dầu ăn / Mật ong', 'Thể lỏng sánh — Chảy từ trên xuống dưới', 'Thể Lỏng (Liquid)', '🍯', 'Dầu ăn và mật ong đều là chất lỏng.', ['Thể rắn cứng', 'Thể khí vô hình', 'Không đổ ra bát được']],
      ['Khí trong quả bóng bay', 'Thể khí — Chiếm đầy không gian bên trong quả bóng', 'Thể Khí (Gas)', '🎈', 'Khi thổi hơi vào bóng bay, chất khí làm quả bóng căng tròn.', ['Nặng như hòn đá', 'Đọng ở đáy cốc', 'Cầm nắm như viên phấn']],
      ['Hơi nước từ nồi nước sôi', 'Thể khí — Bay lan tỏa lên không trung', 'Thể Khí (Gas)', '♨️', 'Hơi nước là nước ở thể khí bốc lên khi đun nóng.', ['Viên nước đá cứng', 'Thanh gỗ khô', 'Hạt cát vàng']]
    ]
  },

  // --- LỚP 3 ---
  {
    id: 'chem_g3_u1',
    subject: 'chemistry',
    gradeNum: 3,
    unitName: 'Unit 1: Tính chất vật lý & Hòa tan của Nước',
    description: 'Màu, mùi, vị và khả năng hòa tan một số chất rắn/lỏng của Nước tinh khiết (TN&XH 3).',
    items: [
      ['Nước tinh khiết', 'Trong suốt, không màu, không mùi, không vị', 'Đặc điểm của Nước', '💧', 'Nước nguyên chất hoàn toàn không có mùi hay vị.', ['Có vị mặn chát', 'Có màu xanh lá', 'Có mùi thơm hoa hồng']],
      ['Muối ăn & Đường kính', 'Tan hoàn toàn trong nước tạo dung dịch trong suốt', 'Tính hòa tan', '🥄', 'Nước hòa tan được đường và muối ăn.', ['Nổi lên mặt nước như xốp', 'Không tan như sỏi đá', 'Biến nước thành đá lạnh']],
      ['Cát, Sỏi & Dầu ăn', 'KHÔNG tan được trong nước', 'Tính hòa tan', '⏳', 'Cát lắng xuống đáy cốc còn dầu ăn nhẹ hơn nên nổi lên trên mặt nước.', ['Tan hết không nhìn thấy', 'Làm nước biến mất', 'Ngọt như nước đường']],
      ['Dòng chảy của nước', 'Chảy từ nơi cao xuống nơi thấp và lan ra mọi phía', 'Đặc điểm của Nước', '🌊', 'Nước sông suối luôn chảy từ đỉnh đồi cao xuống vùng trũng thấp.', ['Tự chảy ngược lên đỉnh núi', 'Đứng yên thành khối vuông', 'Bay thẳng lên vũ trụ']]
    ]
  },
  {
    id: 'chem_g3_u2',
    subject: 'chemistry',
    gradeNum: 3,
    unitName: 'Unit 2: Tính chất của Không khí & Sự cháy',
    description: 'Tính chịu nén/giãn của không khí và vai trò duy trì sự cháy, sự hô hấp.',
    items: [
      ['Bơm lốp xe / Bơm bóng', 'Ứng dụng tính chất Không khí có thể bị nén lại', 'Tính chất Không khí', '🚲', 'Không khí không có hình dạng cố định và chịu nén rất tốt trong săm lốp xe.', ['Bơm nước đá vào lốp', 'Không khí cứng như sắt', 'Không khí không ép lại được']],
      ['Úp cốc kín lên ngọn nến', 'Nến cháy yếu dần rồi tắt hẳn vì hết khí Oxygen', 'Không khí & Sự cháy', '🕯️', 'Sự cháy cần có khí Oxygen trong không khí; khi hết khí này lửa sẽ tắt.', ['Nến cháy sáng mãi mãi', 'Cốc thủy tinh tan chảy thành nước', 'Nến biến thành viên đá']],
      ['Không khí quanh Trái Đất', 'Trong suốt, không màu, không mùi, bao quanh mọi vật', 'Tính chất Không khí', '🌍', 'Khí quyển bao quanh Trái Đất và có mặt ở cả trong các khe đất xốp.', ['Có màu vàng đục', 'Chỉ có ở trong phòng kín', 'Cứng như bức tường']]
    ]
  },

  // --- LỚP 4 (TRỌN BỘ 6 UNITS KHOA HỌC 4 KẾT NỐI TRI THỨC - 10 MỤC / UNIT) ---
  ...GRADE_4_SCIENCE_UNITS,

  // --- LỚP 5 ---
  {
    id: 'chem_g5_u1',
    subject: 'chemistry',
    gradeNum: 5,
    unitName: 'Unit 1: Phân biệt Hỗn hợp và Dung dịch',
    description: 'Khái niệm Hỗn hợp hai hay nhiều chất trộn lẫn và điều kiện tạo thành Dung dịch đồng nhất (Khoa học 5).',
    items: [
      ['Nước muối / Nước đường lọc', 'Dung dịch — Hỗn hợp lỏng đồng nhất của chất tan và dung môi', 'Dung dịch (Solution)', '🥤', 'Trong dung dịch, chất rắn đã tan hoàn toàn và phân bố đều khắp chất lỏng.', ['Cát trộn lẫn với sỏi', 'Các chất tách thành 2 lớp riêng', 'Hạt tiêu nổi trên mặt nước']],
      ['Giấm ăn pha với nước lọc', 'Dung dịch lỏng - lỏng hòa tan hoàn toàn vào nhau', 'Dung dịch (Solution)', '🍶', 'Hai chất lỏng hòa tan đồng nhất vào nhau cũng tạo thành dung dịch.', ['Dầu ăn đổ vào nước', 'Gạo trộn lẫn với thóc', 'Bột mì sống chưa khuấy']],
      ['Muối trộn hạt tiêu / Cát trộn sỏi', 'Hỗn hợp rắn — Mỗi chất vẫn giữ nguyên tính chất ban đầu', 'Hỗn hợp không đồng nhất', '🥗', 'Hai chất rắn trộn vào nhau tạo thành hỗn hợp nhưng không phải dung dịch.', ['Dung dịch trong suốt', 'Hợp chất hóa học mới', 'Nước cất tinh khiết']],
      ['Dầu ăn khuấy vào nước', 'Hỗn hợp không đồng nhất (Dầu không tan, nổi lên trên)', 'Hỗn hợp không đồng nhất', '🫗', 'Vì dầu ăn không tan trong nước nên chỉ tạo hỗn hợp tách lớp, không tạo dung dịch.', ['Dung dịch đồng nhất 100%', 'Dầu ăn biến thành muối', 'Nước biến thành hơi ngay']]
    ]
  },
  {
    id: 'chem_g5_u2',
    subject: 'chemistry',
    gradeNum: 5,
    unitName: 'Unit 2: Sự biến đổi Vật lý và Biến đổi Hóa học',
    description: 'Nhận diện hiện tượng chỉ đổi hình dạng/trạng thái (Vật lý) với hiện tượng sinh ra chất mới (Hóa học).',
    items: [
      ['Đinh sắt để lâu bị gỉ nâu đỏ', 'Biến đổi Hóa học — Sắt đã biến thành chất mới (gỉ sắt giòn, không hút nam châm)', 'Biến đổi Hóa học', '🔩', 'Có sự tạo thành chất mới khác hẳn tính chất ban đầu -> Biến đổi hóa học!', ['Biến đổi Vật lý', 'Chỉ thay đổi hình dạng đinh', 'Sắt vẫn sáng bóng như cũ']],
      ['Đốt cháy tờ giấy / Đun đường cháy thành than', 'Biến đổi Hóa học — Sinh ra than đen, tro và khí mới', 'Biến đổi Hóa học', '🔥', 'Giấy cháy thành tro hoặc đường cháy thành than đắng không thể quay lại chất cũ.', ['Biến đổi Vật lý', 'Chỉ là sự nóng chảy tạm thời', 'Giấy vẫn giữ nguyên tính chất']],
      ['Xé nhỏ tờ giấy / Uốn cong thanh sắt', 'Biến đổi Vật lý — Chỉ thay đổi hình dạng, không sinh chất mới', 'Biến đổi Vật lý', '✂️', 'Mảnh giấy vụn vẫn là chất giấy, thanh sắt cong vẫn là kim loại sắt.', ['Biến đổi Hóa học', 'Sinh ra khí độc mới', 'Biến giấy thành kim loại']],
      ['Hòa tan muối vào nước / Đá lạnh tan thành nước', 'Biến đổi Vật lý — Chất không biến thành chất khác', 'Biến đổi Vật lý', '🧊', 'Khi cô cạn nước muối ta thu lại nguyên vẹn muối ăn ban đầu -> Biến đổi vật lý.', ['Biến đổi Hóa học', 'Nước biến thành xăng dầu', 'Muối biến thành đường']]
    ]
  },

  // --- LỚP 6 ---
  {
    id: 'chem_g6_u1',
    subject: 'chemistry',
    gradeNum: 6,
    unitName: 'Unit 1: Oxygen và Thành phần Không khí',
    description: 'Tính chất của khí Oxygen (O₂), thành phần phần trăm thể tích không khí và bảo vệ môi trường không khí (KHTN 6).',
    items: [
      ['Khí Oxygen (O₂)', 'Chiếm ~21% thể tích không khí; duy trì sự hô hấp và sự cháy', 'Thành phần Không khí', '🫧 O₂', 'Que đóm còn tàn đỏ đưa vào bình chứa khí Oxygen sẽ bùng cháy sáng mãnh liệt.', ['Chiếm 78% không khí', 'Dùng để dập tắt lửa', 'Có màu xanh lam đậm']],
      ['Khí Nitrogen (N₂)', 'Chiếm ~78% thể tích không khí; không duy trì sự cháy và sự thở', 'Thành phần Không khí', '🌬️ N₂', 'Nitrogen chiếm tỉ lệ lớn nhất (gần 4/5 thể tích không khí khô).', ['Chiếm 1% không khí', 'Làm que đóm bùng cháy', 'Là chất rắn ở nhiệt độ thường']],
      ['Carbon dioxide (CO₂), Hơi nước & Khí hiếm', 'Chiếm ~1% thể tích không khí; CO₂ cần cho cây xanh quang hợp', 'Thành phần Không khí', '🌿 CO₂', 'Tuy chỉ chiếm khoảng 1% nhưng CO₂ và hơi nước rất quan trọng cho quang hợp và điều hòa khí hậu.', ['Chiếm 78% không khí', 'Duy trì sự hô hấp cho người', 'Là kim loại dẫn điện']],
      ['Bình khí nén lặn biển / Y tế', 'Ứng dụng quan trọng của khí Oxygen phục vụ hô hấp', 'Ứng dụng Oxygen', '🤿 O₂', 'Thợ lặn, phi công bay cao và bệnh nhân cấp cứu cần bình cung cấp khí Oxygen.', ['Bơm đầy khí CO₂ để thở', 'Dùng để làm đóng băng nước', 'Dùng để cách điện']]
    ]
  },
  {
    id: 'chem_g6_u2',
    subject: 'chemistry',
    gradeNum: 6,
    unitName: 'Unit 2: Chất tinh khiết, Huyền phù, Nhũ tương & Tách chất',
    description: 'Phân biệt Dung dịch, Huyền phù, Nhũ tương và 3 phương pháp tách chất: Lọc, Cô cạn, Chiết (KHTN 6).',
    items: [
      ['Huyền phù (Nước phù sa / Bột sắn dây khuấy nước)', 'Các hạt chất RẮN nhỏ lơ lửng trong chất lỏng', 'Hệ phân tán', '🫗 Rắn/Lỏng', 'Để yên huyền phù một thời gian, các hạt chất rắn sẽ lắng dần xuống đáy bình.', ['Hai chất lỏng trộn lẫn (Nhũ tương)', 'Dung dịch đồng nhất trong suốt', 'Chất tinh khiết 100%']],
      ['Nhũ tương (Hỗn hợp Dầu ăn lắc với Nước / Sữa)', 'Các giọt chất LỎNG nhỏ lơ lửng trong một chất lỏng khác', 'Hệ phân tán', '🫙 Lỏng/Lỏng', 'Dầu ăn và nước đều là chất lỏng không tan vào nhau, khi lắc mạnh tạo thành nhũ tương.', ['Hạt cát rắn trong nước (Huyền phù)', 'Muối tan hết trong nước', 'Khí Oxygen nguyên chất']],
      ['Phương pháp Lọc & Cô cạn', 'Lọc tách chất rắn KHÔNG tan; Cô cạn tách chất rắn TAN', 'Phương pháp Tách chất', '▽ Tách rắn', 'Dùng phễu và giấy lọc để giữ lại cát (không tan); đun cô cạn nước biển để thu muối ăn (tan).', ['Dùng giấy lọc tách được muối đã tan', 'Cô cạn để thu hồi nước tinh khiết bay đi', 'Lọc tách dầu ăn khỏi xăng']],
      ['Phương pháp Chiết (Phễu chiết)', 'Tách hai chất LỎNG không hòa tan vào nhau (VD: Dầu ăn và Nước)', 'Phương pháp Tách chất', '🧪 Tách lỏng', 'Trong phễu chiết, nước nặng hơn nằm ở lớp dưới, mở khóa xả nước ra trước sẽ tách riêng được dầu ăn ở trên!', ['Tách muối hòa tan khỏi nước', 'Tách cát khô khỏi sỏi', 'Nung nóng đá vôi']]
    ]
  },

  // --- LỚP 7 ---
  {
    id: 'chem_g7_u1',
    subject: 'chemistry',
    gradeNum: 7,
    unitName: 'Unit 1: Cấu tạo Nguyên tử & Nguyên tố Hóa học',
    description: 'Ba loại hạt cấu tạo nguyên tử (Proton, Neutron, Electron), điện tích hạt nhân và khối lượng nguyên tử amu (KHTN 7).',
    items: [
      ['Hạt Proton (p)', 'Nằm trong hạt nhân, mang điện tích dương (+1), khối lượng ≈ 1 amu', 'Hạt nhân Nguyên tử', '➕ Proton', 'Số đơn vị điện tích hạt nhân Z chính bằng số hạt Proton (và bằng số Electron).', ['Mang điện tích âm (-1)', 'Không mang điện tích', 'Bay ở lớp vỏ ngoài cùng']],
      ['Hạt Neutron (n)', 'Nằm trong hạt nhân, KHÔNG mang điện, khối lượng ≈ 1 amu', 'Hạt nhân Nguyên tử', '⚪ Neutron', 'Khối lượng nguyên tử tập trung hầu hết ở hạt nhân: A ≈ số p + số n.', ['Mang điện tích dương (+1)', 'Mang điện tích âm (-1)', 'Có khối lượng bằng 0']],
      ['Hạt Electron (e)', 'Chuyển động quanh hạt nhân ở lớp vỏ, mang điện tích âm (-1)', 'Lớp vỏ Nguyên tử', '➖ Electron', 'Trong nguyên tử trung hòa về điện: Số hạt Proton (+) luôn bằng Số hạt Electron (-).', ['Nằm cố định trong hạt nhân', 'Mang điện tích dương (+1)', 'Nặng gấp 1800 lần Proton']],
      ['Nguyên tố Hóa học', 'Tập hợp các nguyên tử có CÙNG số hạt Proton trong hạt nhân', 'Khái niệm cơ bản', '⚛️ Cùng số p', 'Số proton là đặc trưng duy nhất quyết định nguyên tử đó thuộc nguyên tố hóa học nào!', ['Có cùng số hạt Neutron', 'Có cùng số lớp vật chất', 'Có cùng trạng thái rắn']]
    ]
  },
  {
    id: 'chem_g7_u2',
    subject: 'chemistry',
    gradeNum: 7,
    unitName: 'Unit 2: Bảng tuần hoàn các Nguyên tố Hóa học',
    description: 'Cấu tạo Bảng tuần hoàn (Ô nguyên tố, Chu kỳ, Nhóm) và phân loại Kim loại, Phi kim, Khí hiếm.',
    items: [
      ['Chu kỳ (Hàng ngang)', 'Tập hợp các nguyên tố có CÙNG số lớp electron trong nguyên tử', 'Cấu trúc Bảng tuần hoàn', '↔️ Chu kỳ', 'Số thứ tự của Chu kỳ chính bằng số lớp electron (Bảng tuần hoàn có 7 chu kỳ).', ['Có cùng số e lớp ngoài cùng', 'Xếp theo cột dọc', 'Chỉ gồm các khí hiếm']],
      ['Nhóm A (Cột dọc)', 'Các nguyên tố có CÙNG số electron ở lớp ngoài cùng (tính chất gần giống nhau)', 'Cấu trúc Bảng tuần hoàn', '↕️ Nhóm', 'Số thứ tự nhóm A bằng số electron lớp ngoài cùng -> Quyết định tính chất hóa học tương tự nhau.', ['Có cùng số lớp electron', 'Xếp theo hàng ngang', 'Có khối lượng bằng nhau']],
      ['Nhóm Kim loại (Na, K, Mg, Al, Fe, Cu)', 'Chiếm hơn 80% các nguyên tố; dẫn điện, dẫn nhiệt tốt, có ánh kim', 'Phân loại Nguyên tố', '🔩 Kim loại', 'Kim loại nằm ở bên trái và phía dưới bảng tuần hoàn (Nhóm IA, IIA, IIIA và nhóm B).', ['Nằm ở nhóm VIIIA', 'Không dẫn điện dẫn nhiệt', 'Hầu hết là chất khí ở 25°C']],
      ['Nhóm Khí hiếm (He, Ne, Ar — Nhóm VIIIA)', 'Lớp vỏ ngoài cùng bền vững (8e, riêng He là 2e), tồn tại dạng đơn nguyên tử bền', 'Phân loại Nguyên tố', '✨ Khí hiếm', 'Khí hiếm nằm ở cột cuối cùng (nhóm VIIIA), rất kém hoạt động hóa học.', ['Dễ dàng phản ứng nổ với nước', 'Có 1 electron lớp ngoài cùng', 'Là kim loại nặng']]
    ]
  },
  {
    id: 'chem_g7_u3',
    subject: 'chemistry',
    gradeNum: 7,
    unitName: 'Unit 3: Phân tử, Liên kết Hóa học & Quy tắc Hóa trị',
    description: 'Đơn chất, Hợp chất, Liên kết Ion, Liên kết Cộng hóa trị và lập công thức theo Quy tắc Hóa trị.',
    items: [
      ['Đơn chất (O₂, H₂, Fe, Cu)', 'Tạo nên từ MỘT nguyên tố hóa học duy nhất', 'Đơn chất & Hợp chất', '⚛️ Đơn chất', 'Khí Oxygen (O₂) hay thanh Sắt (Fe) chỉ do 1 nguyên tố tạo nên -> Đơn chất.', ['Tạo từ 2 nguyên tố trở lên', 'Là hỗn hợp nhiều chất', 'Ví dụ như H₂O và CO₂']],
      ['Hợp chất (H₂O, CO₂, NaCl, CH₄)', 'Tạo nên từ HAI hay nhiều nguyên tố hóa học trở lên', 'Đơn chất & Hợp chất', '🧪 Hợp chất', 'Nước (H₂O) tạo từ 2 nguyên tố H và O; Muối ăn (NaCl) tạo từ Na và Cl -> Hợp chất.', ['Chỉ tạo từ 1 nguyên tố', 'Ví dụ như khí O₂ và N₂', 'Không có công thức xác định']],
      ['Liên kết Ion (NaCl, CaO, MgCl₂)', 'Lực hút tĩnh điện giữa Ion dương (Kim loại nhường e) và Ion âm (Phi kim nhận e)', 'Liên kết Hóa học', '🧲 Ion', 'Hợp chất ion thường là chất rắn kết tinh, nhiệt độ nóng chảy cao, tan trong nước dẫn điện.', ['Dùng chung cặp electron giữa 2 phi kim', 'Chỉ xảy ra giữa 2 nguyên tử H', 'Là chất khí bay hơi ở 0°C']],
      ['Liên kết Cộng hóa trị (H₂O, CO₂, NH₃, O₂)', 'Hình thành bằng sự DÙNG CHUNG một hay nhiều cặp electron (thường giữa các phi kim)', 'Liên kết Hóa học', '🔗 Cộng hóa trị', 'Các nguyên tử phi kim góp chung electron để cùng đạt cấu hình bền của khí hiếm.', ['Kim loại nhường hẳn electron cho phi kim', 'Chỉ tạo ra từ các kim loại kiềm', 'Luôn là chất rắn dẫn điện']]
    ]
  },

  // --- LỚP 8 ---
  {
    id: 'chem_g8_u1',
    subject: 'chemistry',
    gradeNum: 8,
    unitName: 'Unit 1: Mol, Tỉ khối chất khí & Định luật Bảo toàn Khối lượng',
    description: 'Công thức tính số Mol (n = m/M, V = 24,79·n ở đkc), Tỉ khối dA/B = MA/MB và Định luật Bảo toàn Khối lượng (KHTN 8).',
    items: [
      ['n = m / M (Công thức tính số Mol theo khối lượng)', 'm = n · M (m: khối lượng gam; M: khối lượng mol g/mol)', 'Tính toán Hóa học', '⚖️ n=m/M', 'Muốn tìm số mol n khi biết khối lượng m (gam), ta lấy m chia cho khối lượng mol M!', ['n = m · M', 'n = M / m', 'm = n / M']],
      ['V = 24,79 · n (Thể tích khí ở đkc: 25°C, 1 bar)', '1 mol của bất kỳ chất khí nào ở đkc đều chiếm thể tích 24,79 lít', 'Tính toán Hóa học', '🎈 24,79·n', 'Theo chuẩn SGK mới (điều kiện chuẩn 25°C, 1 bar): V_khí = n × 24,79 (lít).', ['V = 24,79 / n', 'V = 10 · n', 'V = M · 24,79']],
      ['d(A/B) = M_A / M_B (Tỉ khối của khí A đối với khí B)', 'd(A/không khí) = M_A / 29 (Cho biết khí A nặng hay nhẹ hơn không khí)', 'Tính toán Hóa học', '📊 MA/29', 'Khối lượng mol trung bình của không khí là 29 g/mol (예: CO₂ có M=44 > 29 nên nặng hơn không khí).', ['d(A/B) = M_B / M_A', 'd(A/kk) = M_A / 22,4', 'd(A/B) = M_A · M_B']],
      ['Định luật Bảo toàn Khối lượng (A + B → C + D)', 'm_A + m_B = m_C + m_D (Tổng khối lượng chất tham gia bằng tổng khối lượng sản phẩm)', 'Định luật Phản ứng', '🛡️ ∑m_trước=∑m_sau', 'Trong phản ứng hóa học, chỉ có liên kết thay đổi còn số nguyên tử mỗi nguyên tố được bảo toàn!', ['Khối lượng sản phẩm luôn lớn hơn', 'Số phân tử luôn không đổi', 'Thể tích luôn giảm một nửa']]
    ]
  },
  {
    id: 'chem_g8_u2',
    subject: 'chemistry',
    gradeNum: 8,
    unitName: 'Unit 2: Acid, Base và Thang đo độ pH',
    description: 'Nhận biết dung dịch Acid (H⁺, quỳ tím hóa đỏ, pH < 7) và Base (OH⁻, phenolphthalein hóa hồng, pH > 7).',
    items: [
      ['HCl (Hydrochloric acid) & H₂SO₄ (Sulfuric acid)', 'Phân tử có nguyên tử H liên kết gốc acid; tạo ion H⁺, làm quỳ tím hóa ĐỎ (pH < 7)', 'Hũ Acid (pH < 7)', '🩸 Acid H⁺', 'Dung dịch Acid có pH < 7, làm quỳ tím chuyển màu đỏ, tác dụng với kim loại trước H giải phóng H₂.', ['Làm hồng phenolphthalein', 'Có độ pH > 7', 'Gồm kim loại và nhóm -OH']],
      ['NaOH (Sodium hydroxide) & Ca(OH)₂ (Nước vôi trong)', 'Base kiềm tan: tạo ion OH⁻, làm quỳ tím hóa XANH, phenolphthalein hóa HỒNG (pH > 7)', 'Hũ Base (pH > 7)', '🧫 Base OH⁻', 'Dung dịch Base (kiềm) có pH > 7, đổi màu phenolphthalein không màu thành màu hồng.', ['Làm quỳ tím hóa đỏ', 'Có độ pH < 7', 'Không tác dụng với Acid']],
      ['Cu(OH)₂ (Xanh lam) & Fe(OH)₃ (Nâu đỏ)', 'Base KHÔNG tan trong nước (bị nhiệt phân hủy thành Oxide + H₂O)', 'Hũ Base (pH > 7)', '💙 Base kết tủa', 'Các base không tan như Cu(OH)₂, Mg(OH)₂ không làm đổi màu chất chỉ thị nhưng vẫn tan trong dung dịch Acid!', ['Tan tốt trong nước lạnh', 'Thuộc nhóm Acid mạnh', 'Làm quỳ tím hóa đỏ']],
      ['Môi trường Trung tính (Nước cất H₂O, dung dịch NaCl)', 'Có giá trị pH = 7 (Không làm đổi màu quỳ tím và phenolphthalein)', 'Thang pH chuẩn', '⚖️ pH = 7', 'Thang pH từ 1 đến 14: pH < 7 là môi trường Acid, pH = 7 là Trung tính, pH > 7 là môi trường Base.', ['pH = 1 là trung tính', 'pH = 14 là acid mạnh', 'Làm quỳ tím hóa xanh đậm']]
    ]
  },
  {
    id: 'chem_g8_u3',
    subject: 'chemistry',
    gradeNum: 8,
    unitName: 'Unit 3: Oxide và Muối (Phân loại & Điều chế)',
    description: '4 loại Oxide (Oxide acid, Oxide base, Oxide lưỡng tính, Oxide trung tính) và tính chất hóa học của Muối.',
    items: [
      ['CaO, CuO, Fe₂O₃, Na₂O', 'Oxide base — Tác dụng với dung dịch Acid tạo thành Muối và Nước', 'Hũ Oxide', '🪨 Oxide base', 'Đa số oxide của kim loại là Oxide base (VD: CuO + 2HCl → CuCl₂ + H₂O).', ['Thuộc nhóm Muối tan', 'Thuộc nhóm Base kiềm', 'Gồm 3 nguyên tố hóa học']],
      ['CO₂, SO₂, SO₃, P₂O₅', 'Oxide acid — Tác dụng với dung dịch Base (kiềm) tạo thành Muối và Nước', 'Hũ Oxide', '☁️ Oxide acid', 'Hầu hết oxide của phi kim là Oxide acid (riêng CO, NO là oxide trung tính, Al₂O₃, ZnO là oxide lưỡng tính).', ['Tác dụng mạnh với HCl', 'Là kim loại nguyên chất', 'Làm hồng phenolphthalein']],
      ['NaCl, CuSO₄, AgNO₃, Na₂CO₃', 'Muối tan — Hợp chất gồm cation Kim loại (hoặc NH₄⁺) liên kết với anion gốc Acid', 'Hũ Muối (Salt)', '🔷 Muối tan', 'Dung dịch muối có thể tác dụng với Kim loại, Acid, Base hoặc Muối khác (khi thỏa điều kiện kết tủa/khí).', ['Luôn chứa nhóm -OH', 'Chỉ gồm 2 nguyên tố với O', 'Không dẫn điện khi tan']],
      ['CaCO₃ (Đá vôi), BaSO₄, AgCl', 'Muối kết tủa (Không tan trong nước) — Điều kiện để phản ứng trao đổi xảy ra', 'Hũ Muối (Salt)', '💎 Muối kết tủa', 'Phản ứng trao đổi trong dung dịch chỉ xảy ra khi sản phẩm có chất Kết tủa (↓), chất Khí (↑) hoặc Nước (H₂O)!', ['Tan vô hạn trong nước', 'Là những chất khí', 'Thuộc nhóm Oxide acid']]
    ]
  },

  // --- LỚP 9 ---
  {
    id: 'chem_g9_u1',
    subject: 'chemistry',
    gradeNum: 9,
    unitName: 'Unit 1: Tính chất Kim loại & Dãy hoạt động hóa học',
    description: 'Dãy hoạt động hóa học (K, Na, Mg, Al, Zn, Fe, Pb, [H], Cu, Ag, Au) và phương pháp tách kim loại (KHTN 9).',
    items: [
      ['K, Na, Ca (Kim loại hoạt động rất mạnh)', 'Tác dụng trực tiếp với Nước ở nhiệt độ thường tạo dung dịch Kiềm + Khí H₂↑', 'Dãy hoạt động Kim loại', '⚡ K, Na, Ca', 'Các kim loại đứng đầu dãy phản ứng mãnh liệt với nước: 2Na + 2H₂O → 2NaOH + H₂↑ (điều chế bằng điện phân nóng chảy).', ['Đứng sau H trong dãy', 'Không tác dụng với O₂', 'Đẩy được Fe ra khỏi dung dịch muối']],
      ['Mg, Al, Zn, Fe (Kim loại trung bình — đứng trước H)', 'Tác dụng với dung dịch Acid (HCl, H₂SO₄ loãng) giải phóng khí H₂↑ và đẩy kim loại yếu hơn ra khỏi muối', 'Dãy hoạt động Kim loại', '🔩 Mg→Fe', 'Từ Mg trở đi, kim loại đứng trước đẩy được kim loại đứng sau ra khỏi dung dịch muối (VD: Fe + CuSO₄ → FeSO₄ + Cu↓).', ['Không phản ứng với HCl', 'Tan ngay trong nước lạnh', 'Yếu hơn đồng và bạc']],
      ['Cu, Ag, Au (Kim loại hoạt động yếu — đứng sau H)', 'KHÔNG tác dụng với dung dịch HCl và H₂SO₄ loãng (không đẩy được H₂)', 'Dãy hoạt động Kim loại', '🥇 Cu, Ag, Au', 'Do đứng sau [H] trong dãy hoạt động hóa học nên Đồng, Bạc, Vàng không phản ứng với acid loãng.', ['Đẩy được Zn ra khỏi ZnSO₄', 'Tác dụng với nước tạo kiềm', 'Đứng đầu dãy hoạt động']],
      ['Hợp kim (Thép, Gang, Inox, Duralumin)', 'Vật liệu kim loại có chứa thêm nguyên tố khác giúp cứng, bền và chống ăn mòn vượt trội', 'Hợp kim & Tách chất', '🛡️ Hợp kim', 'Gang (2–5% C) và Thép (< 2% C) là hợp kim của Sắt (Fe) với Carbon và một số nguyên tố khác.', ['Là phi kim nguyên chất', 'Mềm hơn kim loại nguyên chất', 'Không dẫn điện']]
    ]
  },
  {
    id: 'chem_g9_u2',
    subject: 'chemistry',
    gradeNum: 9,
    unitName: 'Unit 2: Hydrocarbon — Alkane (Methane) & Alkene (Ethylene)',
    description: 'Cấu tạo phân tử, liên kết đơn/đôi và phản ứng đặc trưng của Methane (CH₄) và Ethylene (C₂H₄).',
    items: [
      ['CH₄ (Methane — Công thức Alkane: CₙH₂ₙ₊₂)', 'Chỉ chứa 4 liên kết đơn C–H; phản ứng đặc trưng là phản ứng cháy và thế với Cl₂', 'Alkane (No)', '🔥 CH₄', 'Methane là khí không màu, nhẹ hơn không khí (M = 16), thành phần chính của khí thiên nhiên và biogas.', ['Làm mất màu dung dịch Bromine', 'Có 1 liên kết đôi C=C', 'Trùng hợp tạo nhựa PE']],
      ['C₂H₄ (Ethylene / CH₂=CH₂ — Alkene: CₙH₂ₙ)', 'Có 1 liên kết đôi C=C kém bền; làm MẤT MÀU dung dịch nước Bromine (Br₂) da cam', 'Alkene (Không no)', '🧪 C₂H₄', 'Phản ứng cộng làm mất màu dung dịch Br₂ được dùng để nhận biết Ethylene (C₂H₄) với Methane (CH₄)!', ['Chỉ có liên kết đơn C-C', 'Không phản ứng với Br₂', 'Có nhóm chức -OH']],
      ['Phản ứng Trùng hợp Ethylene: nCH₂=CH₂ → (–CH₂–CH₂–)ₙ', 'Tạo ra chất dẻo Polyethylene (Nhựa PE) dùng làm màng bọc, túi, ống nhựa', 'Phản ứng Hữu cơ', '♻️ Nhựa PE', 'Nhờ liên kết đôi C=C đứt ra nối các phân tử C₂H₄ lại với nhau tạo mạch polymer dài (PE).', ['Phản ứng của Methane CH₄', 'Sinh ra khí CO₂ và H₂O', 'Là phản ứng trung hòa acid-base']],
      ['Dầu mỏ & Khí thiên nhiên', 'Nguồn nhiên liệu hóa thạch chứa hỗn hợp nhiều Hydrocarbon; chế biến bằng chưng cất phân đoạn', 'Nhiên liệu Hữu cơ', '🛢️ Dầu mỏ', 'Chưng cất dầu mỏ thu được khí đốt, xăng, dầu hỏa, dầu diesel, dầu nhờn và nhựa đường.', ['Tan hoàn toàn trong nước', 'Là hợp chất vô cơ tinh khiết', 'Chỉ chứa khí Oxygen']]
    ]
  },
  {
    id: 'chem_g9_u3',
    subject: 'chemistry',
    gradeNum: 9,
    unitName: 'Unit 3: Ethylic Alcohol, Acetic Acid, Lipid, Carbohydrate & Polymer',
    description: 'Nhóm chức -OH (C₂H₅OH), -COOH (CH₃COOH), phản ứng Ester hóa, Glucose, Tinh bột và Protein.',
    items: [
      ['C₂H₅OH (Ethylic alcohol / Ethanol)', 'Có nhóm -OH; tác dụng với Na giải phóng H₂↑; độ cồn là số ml rượu nguyên chất trong 100ml dung dịch', 'Alcohol & Acid', '🧴 C₂H₅OH', '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑ (Khác với NaOH: C₂H₅OH KHÔNG tác dụng với NaOH!).', ['Làm quỳ tím hóa đỏ', 'Tác dụng với CaCO₃ sủi bọt', 'Có nhóm chức -COOH']],
      ['CH₃COOH (Acetic acid / Giấm ăn 2–5%)', 'Có nhóm -COOH; mang đầy đủ tính chất của một Acid (đổi màu quỳ, tác dụng Kim loại, Base, CaCO₃)', 'Alcohol & Acid', '🍾 CH₃COOH', 'Dùng đá vôi CaCO₃ hoặc quỳ tím để nhận biết CH₃COOH (sủi bọt khí CO₂↑ / quỳ hóa đỏ).', ['Không làm đổi màu quỳ tím', 'Không phản ứng với NaOH', 'Là một Hydrocarbon']],
      ['Phản ứng Ester hóa (CH₃COOH + C₂H₅OH ⇄ CH₃COOC₂H₅ + H₂O)', 'Thuận nghịch (⇄), xúc tác H₂SO₄ đặc, đun nóng → Tạo Ester Ethyl acetate mùi thơm', 'Ester & Lipid', '🌸 Ester hóa', 'Ethyl acetate (CH₃COOC₂H₅) là chất lỏng mùi thơm, nhẹ hơn nước và ít tan trong nước.', ['Phản ứng một chiều hoàn toàn', 'Xảy ra ở nhiệt độ lạnh không cần xúc tác', 'Giải phóng khí Hydrogen']],
      ['Glucose (C₆H₁₂O₆) & Tinh bột ((C₆H₁₀O₅)ₙ)', 'Glucose tham gia phản ứng tráng bạc (Ag↓); Tinh bột làm dung dịch Iodine (I₂) chuyển màu XANH TÍM', 'Glucid & Polymer', '🌾 Tinh bột + I₂', 'Nhỏ dung dịch Iodine vào mặt cắt củ khoai/cơm trắng thấy xuất hiện màu xanh tím đặc trưng!', ['Glucose làm xanh tím Iodine', 'Tinh bột có vị ngọt sắc tan trong nước lạnh', 'Là hợp chất vô cơ']]
    ]
  },

  // ==========================================================================
  // 3. TOÁN HỌC - KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (LỚP 1 -> LỚP 9, TỪNG UNIT)
  // ==========================================================================
  // --- LỚP 1 ---
  {
    id: 'math_g1_u1',
    subject: 'math',
    gradeNum: 1,
    unitName: 'Unit 1: Các số từ 0 đến 10 & So sánh số',
    description: 'Đếm, đọc, viết và so sánh dấu lớn (>), dấu bé (<), dấu bằng (=) các số trong phạm vi 10 (Toán 1).',
    items: [
      ['9 > 6', '9 lớn hơn 6 (Dấu lớn mở miệng về phía số lớn hơn)', 'So sánh số (0–10)', '🐊 9 > 6', 'Miệng dấu so sánh luôn quay về phía số lớn hơn: 9 lớn hơn 6.', ['9 < 6', '9 = 6', '6 > 9']],
      ['4 < 8', '4 bé hơn 8', 'So sánh số (0–10)', '🐣 4 < 8', 'Trên tia số từ 0 đến 10, số 4 đứng trước số 8 nên 4 < 8.', ['4 > 8', '4 = 8', '8 < 4']],
      ['Số lớn nhất có 1 chữ số', 'Là số 9', 'Thứ tự số', '9️⃣ Số 9', 'Các số có 1 chữ số từ 0 đến 9, trong đó 9 là số lớn nhất (10 là số có 2 chữ số).', ['Là số 10', 'Là số 0', 'Là số 8']],
      ['Số liền sau của số 7', 'Là số 8 (Đếm thêm 1 đơn vị: 7 + 1 = 8)', 'Thứ tự số', '8️⃣ Liền sau 7', 'Muốn tìm số liền sau của một số, ta đếm thêm 1 đơn vị.', ['Là số 6', 'Là số 9', 'Là số 5']]
    ]
  },
  {
    id: 'math_g1_u2',
    subject: 'math',
    gradeNum: 1,
    unitName: 'Unit 2: Phép cộng & Phép trừ trong phạm vi 10',
    description: 'Tính nhẩm nhanh các phép cộng và phép trừ trong phạm vi 10 (Toán 1 Kết nối tri thức).',
    items: [
      ['6 + 4', '= 10 (Gộp 6 và 4 được 10)', 'Phép cộng phạm vi 10', '➕ 6+4=10', 'Cặp số bạn thân凑 đủ 10: 6 + 4 = 10, 7 + 3 = 10, 8 + 2 = 10, 9 + 1 = 10.', ['= 8', '= 9', '= 7']],
      ['5 + 3', '= 8 (5 đếm thêm 3 bằng 8)', 'Phép cộng phạm vi 10', '➕ 5+3=8', 'Có 5 quả táo, thêm 3 quả táo là có tất cả 8 quả táo.', ['= 7', '= 9', '= 6']],
      ['10 - 3', '= 7 (10 bớt 3 còn 7)', 'Phép trừ phạm vi 10', '➖ 10-3=7', 'Vì 7 + 3 = 10 nên 10 - 3 = 7.', ['= 6', '= 8', '= 5']],
      ['9 - 4', '= 5 (9 bớt 4 còn 5)', 'Phép trừ phạm vi 10', '➖ 9-4=5', '9 ngón tay cụp xuống 4 ngón tay thì còn lại 5 ngón tay.', ['= 4', '= 6', '= 3']]
    ]
  },
  {
    id: 'math_g1_u3',
    subject: 'math',
    gradeNum: 1,
    unitName: 'Unit 3: Hình phẳng & Hình khối quanh em',
    description: 'Nhận biết Hình vuông, Hình tròn, Hình tam giác, Hình chữ nhật và Khối lập phương, Khối hộp chữ nhật.',
    items: [
      ['Hình tam giác', 'Hình phẳng có 3 cạnh thẳng và 3 góc', 'Hình phẳng', '🔺 Tam giác', 'Tam là 3 -> Hình tam giác có đúng 3 cạnh và 3 đỉnh.', ['Có 4 cạnh bằng nhau', 'Tròn xoe không có góc', 'Có 6 mặt vuông']],
      ['Hình vuông', 'Hình phẳng có 4 cạnh dài bằng nhau và 4 góc vuông', 'Hình phẳng', '🟦 Hình vuông', 'Bốn cạnh của hình vuông có độ dài bằng nhau.', ['Chỉ có 3 cạnh', 'Không có góc nào', 'Có 5 cạnh']],
      ['Khối lập phương (Như rubik, xúc xắc)', 'Hình khối không gian có 6 mặt đều là Hình vuông bằng nhau', 'Hình khối', '🎲 Lập phương', 'Khối xúc xắc hoặc khối rubik 3x3 là dạng Khối lập phương.', ['Là hình tròn phẳng', 'Có 3 cạnh', 'Là đường thẳng']],
      ['Khối hộp chữ nhật (Như hộp sữa, viên gạch)', 'Hình khối không gian có 6 mặt đều là Hình chữ nhật', 'Hình khối', '📦 Hộp chữ nhật', 'Hộp bánh, hộp sữa giấy, tủ lạnh có dạng Khối hộp chữ nhật.', ['Là hình tam giác', 'Chỉ có 1 mặt phẳng', 'Tròn như quả bóng']]
    ]
  },

  // --- LỚP 2 ---
  {
    id: 'math_g2_u1',
    subject: 'math',
    gradeNum: 2,
    unitName: 'Unit 1: Phép cộng, Phép trừ (qua 10) trong phạm vi 20',
    description: 'Phương pháp tách số gộp đủ chục (10) để cộng trừ nhẩm nhanh trong phạm vi 20 (Toán 2).',
    items: [
      ['8 + 5', '= 13 (Tách 5 = 2 + 3 → 8 + 2 = 10 → 10 + 3 = 13)', 'Cộng qua 10', '➕ 8+5=13', 'Số 8 cần thêm 2 để tròn 10, sau đó lấy 10 cộng 3 bằng 13.', ['= 12', '= 14', '= 15']],
      ['9 + 7', '= 16 (Tách 7 = 1 + 6 → 9 + 1 = 10 → 10 + 6 = 16)', 'Cộng qua 10', '➕ 9+7=16', 'Cộng với 9: chỉ cần bớt 1 ở số kia gộp vào 9 thành 10!', ['= 15', '= 17', '= 14']],
      ['14 - 6', '= 8 (Trừ 4 để về 10, rồi lấy 10 - 2 = 8)', 'Trừ qua 10', '➖ 14-6=8', 'Vì 8 + 6 = 14 nên 14 - 6 = 8.', ['= 7', '= 9', '= 6']],
      ['15 - 8', '= 7 (Vì 7 + 8 = 15)', 'Trừ qua 10', '➖ 15-8=7', 'Tách 8 = 5 + 3: lấy 15 - 5 = 10, rồi 10 - 3 = 7.', ['= 6', '= 8', '= 9']]
    ]
  },
  {
    id: 'math_g2_u2',
    subject: 'math',
    gradeNum: 2,
    unitName: 'Unit 2: Phép nhân & Phép chia (Bảng nhân 2, 5 & Bảng chia 2, 5)',
    description: 'Ý nghĩa phép nhân là tổng các số hạng bằng nhau và thuộc lòng bảng nhân, chia 2 và 5.',
    items: [
      ['2 × 8', '= 16 (2 được lấy 8 lần)', 'Bảng nhân 2 & 5', '✖️ 2×8=16', 'Hai nhân tám bằng mười sáu.', ['= 14', '= 18', '= 10']],
      ['5 × 7', '= 35 (5 được lấy 7 lần)', 'Bảng nhân 2 & 5', '🖐️ 5×7=35', 'Năm nhân bảy bằng ba mươi lăm.', ['= 30', '= 40', '= 12']],
      ['18 : 2', '= 9 (Vì 2 × 9 = 18)', 'Bảng chia 2 & 5', '➗ 18:2=9', 'Muốn tìm thương trong phép chia 2, ta nhẩm ngược bảng nhân 2.', ['= 8', '= 7', '= 16']],
      ['40 : 5', '= 8 (Vì 5 × 8 = 40)', 'Bảng chia 2 & 5', '➗ 40:5=8', 'Năm nhân tám bằng bốn mươi, nên 40 : 5 = 8.', ['= 7', '= 9', '= 6']]
    ]
  },
  {
    id: 'math_g2_u3',
    subject: 'math',
    gradeNum: 2,
    unitName: 'Unit 3: Độ dài (dm, m, km), Khối lượng (kg), Dung tích (lít) & Khối trụ - Khối cầu',
    description: 'Quy đổi đơn vị đo lường cơ bản và nhận diện Khối trụ, Khối cầu trong thực tế.',
    items: [
      ['1 m (mét) đổi ra đề-xi-mét và xăng-ti-mét', '1 m = 10 dm = 100 cm', 'Đơn vị Đo lường', '📏 1m=10dm', 'Mỗi đơn vị đo độ dài liền kề hơn kém nhau 10 lần: 1m = 10dm, 1dm = 10cm.', ['1 m = 10 cm', '1 m = 100 dm', '1 m = 1000 cm']],
      ['1 km (ki-lô-mét) đổi ra mét', '1 km = 1000 m', 'Đơn vị Đo lường', '🛣️ 1km=1000m', 'Ki-lô-mét dùng để đo quãng đường dài, 1 km bằng 1000 m.', ['1 km = 100 m', '1 km = 10 m', '1 km = 500 m']],
      ['Khối cầu (Như quả bóng đá, viên bi ve, Trái Đất)', 'Lăn được về mọi phía, không có mặt phẳng nào', 'Hình học Không gian', '⚽ Khối cầu', 'Quả bóng tròn lăn được mọi hướng có dạng Khối cầu.', ['Có 2 mặt đáy phẳng', 'Có 6 mặt vuông', 'Không lăn được']],
      ['Khối trụ (Như lon nước ngọt, hộp sữa ông thọ, khúc gỗ tròn)', 'Có 2 mặt đáy là 2 hình tròn bằng nhau, đặt nằm ngang thì lăn được', 'Hình học Không gian', '🥫 Khối trụ', 'Lon nước ngọt có 2 đáy phẳng hình tròn và mặt xung quanh cong -> Khối trụ.', ['Lăn được về mọi phía như bóng', 'Có 6 mặt chữ nhật', 'Có đỉnh nhọn']]
    ]
  },

  // --- LỚP 3 ---
  {
    id: 'math_g3_u1',
    subject: 'math',
    gradeNum: 3,
    unitName: 'Unit 1: Bảng nhân, Bảng chia 6, 7, 8, 9 & Phép chia có dư',
    description: 'Làm chủ bảng cửu chương 6–9 và quy tắc Số dư luôn bé hơn Số chia (Toán 3 Kết nối tri thức).',
    items: [
      ['7 × 8', '= 56 (Mẹo nhớ dãy số liên tiếp: 56 = 7 × 8)', 'Bảng cửu chương 6–9', '✖️ 7×8=56', 'Bảy nhân tám bằng năm mươi sáu.', ['= 54', '= 48', '= 64']],
      ['8 × 9', '= 72 (9 × 8 = 72)', 'Bảng cửu chương 6–9', '✖️ 8×9=72', 'Tám nhân chín bằng bảy mươi hai.', ['= 63', '= 81', '= 64']],
      ['63 : 7', '= 9 (Vì 7 × 9 = 63)', 'Bảng cửu chương 6–9', '➗ 63:7=9', 'Bảy nhân chín bằng sáu mươi ba, nên 63 : 7 = 9.', ['= 8', '= 7', '= 6']],
      ['Quy tắc Phép chia có dư (a : b = c dư r)', 'Số dư (r) LUÔN BÉ HƠN số chia (b): 0 < r < b', 'Phép chia có dư', '⚠️ Dư < Số chia', 'Ví dụ: Trong phép chia cho 5, số dư lớn nhất có thể chỉ là 4 (không bao giờ dư ≥ 5)!', ['Số dư lớn hơn số chia', 'Số dư bằng số chia', 'Số dư lớn hơn số bị chia']]
    ]
  },
  {
    id: 'math_g3_u2',
    subject: 'math',
    gradeNum: 3,
    unitName: 'Unit 2: Biểu thức số & Thứ tự thực hiện các phép tính',
    description: 'Quy tắc Nhân chia trước - Cộng trừ sau, tính biểu thức có dấu ngoặc ( ) và gấp một số lên/giảm đi một số lần.',
    items: [
      ['Biểu thức có Cộng, Trừ, Nhân, Chia (không ngoặc)', 'Thực hiện NHÂN, CHIA trước → CỘNG, TRỪ sau', 'Quy tắc Biểu thức', '🥇 Nhân chia trước', 'Ví dụ: 10 + 5 × 2 = 10 + 10 = 20 (không được lấy 10 + 5 trước!).', ['Tính từ phải sang trái', 'Cộng trừ trước, nhân chia sau', 'Tùy ý thích phép nào tính trước']],
      ['Biểu thức có dấu ngoặc tròn ( )', 'Thực hiện các phép tính TRONG NGOẶC ( ) trước tiên', 'Quy tắc Biểu thức', ' brackets ( ) Trước', 'Ví dụ: (10 + 5) × 2 = 15 × 2 = 30.', ['Tính ngoài ngoặc trước', 'Bỏ dấu ngoặc đi', 'Chỉ tính phép nhân ngoài ngoặc']],
      ['Gấp một số lên k lần', 'Ta lấy số đó NHÂN với số lần k', 'Gấp & Giảm số lần', '✖️ Nhân k', 'Ví dụ: Gấp 6 lên 4 lần ta được 6 × 4 = 24 (chú ý phân biệt với "thêm 4 đơn vị" là 6 + 4).', ['Lấy số đó cộng với k', 'Lấy số đó chia cho k', 'Lấy số đó trừ đi k']],
      ['Giảm một số đi k lần', 'Ta lấy số đó CHIA cho số lần k', 'Gấp & Giảm số lần', '➗ Chia k', 'Ví dụ: Giảm 24 đi 4 lần ta được 24 : 4 = 6 (phân biệt với "bớt 4 đơn vị" là 24 - 4).', ['Lấy số đó trừ đi k', 'Lấy số đó nhân với k', 'Lấy k chia cho số đó']]
    ]
  },
  {
    id: 'math_g3_u3',
    subject: 'math',
    gradeNum: 3,
    unitName: 'Unit 3: Chu vi, Diện tích Hình chữ nhật, Hình vuông & Chữ số La Mã',
    description: 'Công thức tính Chu vi, Diện tích hình vuông/chữ nhật và đọc viết các số La Mã từ I đến XX.',
    items: [
      ['Chu vi & Diện tích Hình chữ nhật (dài a, rộng b)', 'Chu vi P = (a + b) × 2 | Diện tích S = a × b', 'Chu vi & Diện tích', '🟧 HCN (a,b)', 'Cạnh a và b phải cùng đơn vị đo trước khi thay vào công thức.', ['P = a × b | S = (a + b) × 2', 'P = a + b | S = a × 4', 'P = a × 4 | S = a × a']],
      ['Chu vi & Diện tích Hình vuông (cạnh a)', 'Chu vi P = a × 4 | Diện tích S = a × a', 'Chu vi & Diện tích', '🟦 Hình vuông (a)', 'Ví dụ: Hình vuông cạnh 5cm có Chu vi P = 5×4 = 20 cm và Diện tích S = 5×5 = 25 cm².', ['P = a × a | S = a × 4', 'P = a × 2 | S = a + a', 'P = (a + 4) × 2']],
      ['Chữ số La Mã: IV, V, VI, IX, X, XI, XIX, XX', 'IV = 4; V = 5; VI = 6; IX = 9; X = 10; XIX = 19; XX = 20', 'Số La Mã', '🏛️ IV=4, IX=9', 'Quy tắc La Mã: I đứng TRƯỚC V hoặc X thì trừ đi 1 (IV = 4, IX = 9); đứng SAU thì cộng thêm 1 (VI = 6, XI = 11).', ['IV = 6 và VI = 4', 'IX = 11 và XI = 9', 'XX = 100']],
      ['Điểm ở giữa & Trung điểm của đoạn thẳng AB', 'M là trung điểm AB khi M nằm giữa A, B và MA = MB = AB : 2', 'Hình học Lớp 3', '📍 Trung điểm M', 'Trung điểm M chia đoạn thẳng AB thành hai phần dài bằng nhau.', ['M chỉ cần nằm giữa A và B', 'MA lớn gấp đôi MB', 'M nằm ngoài đoạn thẳng AB']]
    ]
  },

  // --- LỚP 4 (TRỌN BỘ 6 UNITS TOÁN 4 KẾT NỐI TRI THỨC - 10 MỤC / UNIT) ---
  ...GRADE_4_MATH_UNITS,

  // --- LỚP 5 ---
  {
    id: 'math_g5_u1',
    subject: 'math',
    gradeNum: 5,
    unitName: 'Unit 1: Số thập phân & Tỉ số phần trăm',
    description: 'Cấu tạo số thập phân, các phép tính cộng trừ nhân chia số thập phân và bài toán Tỉ số phần trăm (Toán 5).',
    items: [
      ['Nhân số thập phân với 10; 100; 1000...', 'Chuyển dấu phẩy sang bên PHẢI 1; 2; 3... chữ số', 'Số thập phân', '➡️ Dịch phải', 'Còn khi nhân với 0,1; 0,01; 0,001 (hoặc chia cho 10; 100; 1000) thì chuyển dấu phẩy sang bên TRÁI!', ['Chuyển dấu phẩy sang bên trái', 'Giữ nguyên vị trí dấu phẩy', 'Bỏ dấu phẩy đi luôn']],
      ['Tìm Tỉ số phần trăm của hai số a và b', 'Lấy a chia cho b, nhân thương với 100 rồi viết ký hiệu %: (a : b) × 100%', 'Tỉ số phần trăm (%)', '📊 (a:b)×100%', 'Ví dụ: Tỉ số phần trăm của 3 và 4 là (3 : 4) = 0,75 = 75%.', ['Lấy (a × b) : 100%', 'Lấy (b : a) : 100', 'Lấy a + b rồi thêm %']],
      ['Tìm p% của một số A cho trước', 'Lấy A × p : 100 (hoặc A : 100 × p)', 'Tỉ số phần trăm (%)', '🎯 A × p : 100', 'Ví dụ: Tìm 20% của 150.000đ -> 150.000 × 20 : 100 = 30.000đ.', ['Lấy A : p × 100', 'Lấy A + p', 'Lấy 100 : A × p']],
      ['Đổi đơn vị Diện tích: cm², dm², m², ha (héc-ta), km²', '1 m² = 100 dm² | 1 ha = 10.000 m² | 1 km² = 100 ha', 'Đo diện tích', '🗺️ 1ha = 10.000m²', 'Hai đơn vị đo diện tích liền kề hơn kém nhau 100 lần (khác với độ dài là 10 lần!).', ['1 m² = 10 dm²', '1 ha = 100 m²', '1 km² = 10 ha']]
    ]
  },
  {
    id: 'math_g5_u2',
    subject: 'math',
    gradeNum: 5,
    unitName: 'Unit 2: Diện tích Hình tam giác, Hình thang, Hình tròn & Thể tích Hình hộp',
    description: 'Hệ thống công thức Hình học trọng tâm Lớp 5: Tam giác, Hình thang, Hình tròn, Hình hộp chữ nhật & Hình lập phương.',
    items: [
      ['Diện tích Hình tam giác (đáy a, chiều cao h)', 'S = (a × h) : 2 (Đáy nhân chiều cao cùng đơn vị đo rồi chia cho 2)', 'Hình phẳng Lớp 5', '🔺 S=(a×h):2', 'Muốn tìm chiều cao h khi biết diện tích S và đáy a: h = (S × 2) : a (nhớ nhân 2 trước!).', ['S = a × h', 'S = (a + h) : 2', 'S = a × h × 2']],
      ['Diện tích Hình thang (đáy lớn a, đáy bé b, chiều cao h)', 'S = (a + b) × h : 2 (Tổng hai đáy nhân chiều cao rồi chia cho 2)', 'Hình phẳng Lớp 5', '📐 S=(a+b)×h:2', 'Đáy lớn đáy nhỏ ta mang cộng vào, cộng vào nhân với chiều cao, chia đôi lấy nửa thế nào cũng ra!', ['S = a × b × h : 2', 'S = (a + b) : 2', 'S = (a - b) × h : 2']],
      ['Chu vi & Diện tích Hình tròn (bán kính r, đường kính d = 2r)', 'Chu vi C = d × 3,14 = 2 × r × 3,14 | Diện tích S = r × r × 3,14', 'Hình phẳng Lớp 5', '⭕ C & S Tròn', 'Cẩn thận: Chu vi dùng 2×r×3,14 còn Diện tích dùng bán kính nhân bán kính (r×r×3,14)!', ['S = d × d × 3,14', 'C = r × r × 3,14', 'S = r × 2 × 3,14']],
      ['Thể tích Hình hộp chữ nhật (a, b, c) & Hình lập phương (cạnh a)', 'V_hộp = a × b × c | V_lập phương = a × a × a (1 dm³ = 1 lít)', 'Hình khối Không gian', '🧊 V=a×b×c', 'Lưu ý quan trọng: 1 dm³ đúng bằng 1 lít nước; 1 m³ = 1000 dm³ = 1000 lít.', ['V_hộp = (a + b) × 2 × c', 'V_lập phương = a × a × 6', '1 dm³ = 100 lít']]
    ]
  },
  {
    id: 'math_g5_u3',
    subject: 'math',
    gradeNum: 5,
    unitName: 'Unit 3: Số đo Thời gian & Toán Chuyển động đều (Vận tốc, Quãng đường, Thời gian)',
    description: 'Bộ 3 công thức vàng của chuyển động đều (v, s, t) và đổi đơn vị thời gian (giờ, phút, giây).',
    items: [
      ['Tính Vận tốc (v) khi biết Quãng đường (s) và Thời gian (t)', 'v = s : t (Đơn vị: km/h hoặc m/s)', 'Toán Chuyển động', '🏎️ v = s : t', 'Muốn tính vận tốc ta lấy quãng đường chia cho thời gian.', ['v = s × t', 'v = t : s', 'v = s - t']],
      ['Tính Quãng đường (s) khi biết Vận tốc (v) và Thời gian (t)', 's = v × t', 'Toán Chuyển động', '🛣️ s = v × t', 'Muốn tính quãng đường ta lấy vận tốc nhân với thời gian (chú ý v và t phải khớp đơn vị!).', ['s = v : t', 's = t : v', 's = v + t']],
      ['Tính Thời gian (t) khi biết Quãng đường (s) và Vận tốc (v)', 't = s : v', 'Toán Chuyển động', '⏱️ t = s : v', 'Muốn tính thời gian đi ta lấy quãng đường chia cho vận tốc.', ['t = s × v', 't = v : s', 't = s - v']],
      ['Đổi số đo Thời gian sang số thập phân (Hệ 60)', '15 phút = 0,25 giờ | 30 phút = 0,5 giờ | 45 phút = 0,75 giờ (Lấy số phút chia 60!)', 'Đổi Thời gian', '🕐 Chia cho 60', 'Tuyệt đối chú ý: 1 giờ = 60 phút, nên 30 phút = 30/60 = 0,5 giờ (KHÔNG PHẢI 0,3 giờ!).', ['30 phút = 0,3 giờ', '15 phút = 0,15 giờ', '45 phút = 0,45 giờ']]
    ]
  },

  // --- LỚP 6 ---
  {
    id: 'math_g6_u1',
    subject: 'math',
    gradeNum: 6,
    unitName: 'Unit 1: Tập hợp, Lũy thừa với số mũ tự nhiên & Thứ tự thực hiện phép tính',
    description: 'Các ký hiệu tập hợp (∈, ∉), quy tắc nhân chia hai lũy thừa cùng cơ số và thứ tự ưu tiên phép tính (Toán 6).',
    items: [
      ['aᵐ · aⁿ (Nhân hai lũy thừa cùng cơ số)', '= aᵐ⁺ⁿ (Giữ nguyên cơ số a, CỘNG hai số mũ)', 'Lũy thừa', '🔼 aᵐ⁺ⁿ', 'Ví dụ: 2³ · 2⁴ = 2³⁺⁴ = 2⁷ (chú ý a¹ = a và a⁰ = 1 với a ≠ 0).', ['= aᵐ·ⁿ', '= aᵐ⁻ⁿ', '= (2a)ᵐ⁺ⁿ']],
      ['aᵐ : aⁿ (Chia hai lũy thừa cùng cơ số, a ≠ 0, m ≥ n)', '= aᵐ⁻ⁿ (Giữ nguyên cơ số a, TRỪ hai số mũ)', 'Lũy thừa', '🔽 aᵐ⁻ⁿ', 'Ví dụ: 5⁶ : 5² = 5⁶⁻² = 5⁴.', ['= aᵐ:ⁿ', '= aᵐ⁺ⁿ', '= 1ᵐ⁻ⁿ']],
      ['Thứ tự thực hiện phép tính (Không có ngoặc)', 'Lũy thừa → Nhân và Chia → Cộng và Trừ', 'Thứ tự Phép tính', '🥇 Lũy thừa trước', 'Nếu có ngoặc thì thực hiện theo thứ tự: Ngoặc tròn ( ) → Ngoặc vuông [ ] → Ngoặc nhọn { }.', ['Nhân chia trước rồi mới tính Lũy thừa', 'Cộng trừ trước Lũy thừa', 'Tính tùy ý từ phải qua trái']],
      ['Ký hiệu thuộc (∈) và không thuộc (∉) Tập hợp', 'x ∈ A (phần tử x thuộc tập hợp A) | y ∉ A (y không thuộc tập A)', 'Tập hợp', '∈ Tập hợp', 'Tập hợp số tự nhiên ký hiệu là ℕ = {0; 1; 2; 3; ...}; tập số tự nhiên khác 0 là ℕ* = {1; 2; 3; ...}.', ['0 ∈ ℕ*', 'x = A', 'Dùng ký hiệu ∈ cho hai tập hợp']]
    ]
  },
  {
    id: 'math_g6_u2',
    subject: 'math',
    gradeNum: 6,
    unitName: 'Unit 2: Tính chia hết, Số nguyên tố, ƯCLN và BCNN',
    description: 'Dấu hiệu chia hết cho 2, 3, 5, 9; Số nguyên tố và cách tìm Ước chung lớn nhất (ƯCLN), Bội chung nhỏ nhất (BCNN).',
    items: [
      ['Dấu hiệu chia hết cho 2 và cho 5', 'Chia hết cho 2: tận cùng là 0, 2, 4, 6, 8 | Chia hết cho 5: tận cùng là 0 hoặc 5', 'Dấu hiệu Chia hết', '🔚 Chữ số tận cùng', 'Số chia hết cho cả 2 và 5 thì chữ số tận cùng bắt buộc phải là chữ số 0!', ['Tổng các chữ số chia hết cho 2 và 5', 'Tận cùng là 3 hoặc 9', 'Mọi số lẻ đều chia hết cho 5']],
      ['Dấu hiệu chia hết cho 3 và cho 9', 'TỔNG các chữ số của số đó chia hết cho 3 (hoặc chia hết cho 9)', 'Dấu hiệu Chia hết', '➕ Tổng chữ số', 'Ví dụ: Số 252 có tổng các chữ số 2 + 5 + 2 = 9 ⋮ 9 nên 252 chia hết cho cả 9 và 3.', ['Chữ số tận cùng là 3 hoặc 9', 'Chữ số đầu tiên là 3', 'Chỉ cần là số lẻ']],
      ['Số nguyên tố (2, 3, 5, 7, 11, 13, 17, 19...)', 'Số tự nhiên lớn hơn 1, chỉ có đúng 2 ước là 1 và chính nó (Số 2 là số nguyên tố chẵn duy nhất)', 'Số nguyên tố & ƯCLN/BCNN', '💎 Số nguyên tố', 'Chú ý: Số 0 và số 1 KHÔNG phải là số nguyên tố cũng không phải là hợp số!', ['Số 1 là số nguyên tố nhỏ nhất', 'Mọi số nguyên tố đều là số lẻ', 'Số 9 và 15 là số nguyên tố']],
      ['Cách tìm ƯCLN và BCNN bằng phân tích thừa số nguyên tố', 'ƯCLN: Tích thừa số CHUNG với số mũ NHỎ NHẤT | BCNN: Tích thừa số CHUNG & RIÊNG với số mũ LỚN NHẤT', 'Số nguyên tố & ƯCLN/BCNN', '🔑 ƯCLN & BCNN', 'Mẹo nhớ: ƯCLN -> Chung + Nhỏ nhất; BCNN -> Chung và Riêng + Lớn nhất!', ['ƯCLN lấy thừa số chung và riêng mũ lớn nhất', 'BCNN chỉ lấy thừa số chung mũ nhỏ nhất', 'ƯCLN luôn lớn hơn BCNN']]
    ]
  },
  {
    id: 'math_g6_u3',
    subject: 'math',
    gradeNum: 6,
    unitName: 'Unit 3: Số nguyên Âm/Dương, Quy tắc Dấu ngoặc & Hình có Trục/Tâm đối xứng',
    description: 'Cộng, trừ, nhân, chia trong tập hợp Số nguyên ℤ, quy tắc bỏ dấu ngoặc và tính đối xứng phẳng.',
    items: [
      ['Cộng hai số nguyên âm: (-a) + (-b) (với a, b > 0)', '= -(a + b) (Cộng hai phần số tự nhiên rồi đặt dấu "-" đằng trước)', 'Phép tính Số nguyên ℤ', '🌡️ (-5)+(-7)=-12', 'Ví dụ: (-5) + (-7) = -(5 + 7) = -12. Còn hai số đối nhau có tổng bằng 0: (-a) + a = 0.', ['= +(a + b)', '= -(a - b)', 'Hai số âm cộng nhau ra số dương']],
      ['Quy tắc dấu Phép nhân (và Phép chia) hai số nguyên', 'Cùng dấu ra DƯƠNG: (-) · (-) = (+) | Khác dấu ra ÂM: (-) · (+) = (-)', 'Phép tính Số nguyên ℤ', '✨ (-)·(-)=(+)', 'Ví dụ: (-4) · (-6) = +24, trong khi (-4) · (+6) = -24.', ['Hai số âm nhân nhau ra số âm', 'Hai số trái dấu nhân nhau ra số dương', '(-5)² = -25']],
      ['Quy tắc Bỏ dấu ngoặc có dấu "-" đằng trước', 'Phải ĐỔI DẤU tất cả các số hạng bên trong ngoặc: "+" thành "-" và "-" thành "+"', 'Quy tắc Dấu ngoặc', '🔄 Đổi dấu trong ngoặc', 'Ví dụ: a - (b - c + d) = a - b + c - d.', ['Giữ nguyên dấu các số hạng trong ngoặc', 'Chỉ đổi dấu số hạng đầu tiên', 'Đổi phép cộng thành phép nhân']],
      ['Hình có Trục đối xứng & Hình có Tâm đối xứng', 'Hình tròn, Hình vuông, Hình chữ nhật, Hình thoi, Lục giác đều có CẢ trục đối xứng và tâm đối xứng', 'Tính đối xứng', '🦋 Đối xứng', 'Riêng Tam giác đều và Hình thang cân có trục đối xứng nhưng KHÔNG có tâm đối xứng; Hình bình hành có tâm đối xứng nhưng không có trục đối xứng!', ['Hình bình hành có 2 trục đối xứng', 'Tam giác đều có tâm đối xứng', 'Hình tròn chỉ có 1 trục đối xứng']]
    ]
  },

  // --- LỚP 7 ---
  {
    id: 'math_g7_u1',
    subject: 'math',
    gradeNum: 7,
    unitName: 'Unit 1: Số hữu tỉ, Số thực, Căn bậc hai số học & Tỉ lệ thức',
    description: 'Lũy thừa số hữu tỉ, Căn bậc hai số học, Giá trị tuyệt đối và Tính chất Dãy tỉ số bằng nhau (Toán 7).',
    items: [
      ['Tỉ lệ thức a/b = c/d & Dãy tỉ số bằng nhau', 'a/b = c/d ⇔ a·d = b·c | a/b = c/d = (a + c)/(b + d) = (a - c)/(b - d)', 'Tỉ lệ thức', '🔗 (a+c)/(b+d)', 'Tính chất dãy tỉ số bằng nhau là công cụ chủ lực giải các bài toán chia tỉ lệ ở Lớp 7.', ['a/b = c/d ⇔ a·c = b·d', 'a/b = c/d = (a·c)/(b+d)', 'a/b = c/d = (a+b)/(c+d)']],
      ['Căn bậc hai số học của số a ≥ 0 (Ký hiệu √a)', 'Là số x KHÔNG ÂM (x ≥ 0) sao cho x² = a (Ví dụ: √25 = 5)', 'Số thực & Căn bậc hai', '√25 = 5', 'Chú ý: √25 chỉ bằng 5 (không âm), tuyệt đối không viết √25 = ±5!', ['√25 = -5', '√25 = ±5', 'Có căn bậc hai của số âm -9']],
      ['Giá trị tuyệt đối của số thực x (Ký hiệu |x|)', '|x| ≥ 0 với mọi x; |x| = |-x| (Khoảng cách từ điểm x đến điểm 0 trên trục số)', 'Số thực & Căn bậc hai', '📏 |-3,5| = 3,5', 'Ví dụ: |3,5| = 3,5 và |-3,5| = 3,5. Nếu |x| = 4 thì x = 4 hoặc x = -4.', ['|-3,5| = -3,5', 'Giá trị tuyệt đối có thể là số âm', '|x| = 4 chỉ có 1 nghiệm x = 4']],
      ['Đại lượng Tỉ lệ thuận (y = k·x) & Tỉ lệ nghịch (x·y = a)', 'Tỉ lệ thuận: y₁/x₁ = y₂/x₂ = k | Tỉ lệ nghịch: x₁·y₁ = x₂·y₂ = a', 'Tỉ lệ Thuận & Nghịch', '⚖️ y=kx & xy=a', 'Số công nhân và thời gian hoàn thành công việc (cùng năng suất) là hai đại lượng tỉ lệ nghịch (x₁·y₁ = x₂·y₂).', ['Tỉ lệ thuận thì tích x·y không đổi', 'Tỉ lệ nghịch thì tỉ số y/x không đổi', 'Số tiền và số quyển vở mua được là tỉ lệ nghịch']]
    ]
  },
  {
    id: 'math_g7_u2',
    subject: 'math',
    gradeNum: 7,
    unitName: 'Unit 2: Góc đối đỉnh, Tiên đề Euclid & Các trường hợp Bằng nhau của Tam giác',
    description: 'Hai đường thẳng song song, Tổng 3 góc tam giác và 3 trường hợp bằng nhau (c.c.c, c.g.c, g.c.g).',
    items: [
      ['Hai đường thẳng song song bị cắt bởi đường thứ ba', 'Hai góc सो le trong bằng nhau; Hai góc đồng vị bằng nhau; Hai góc trong cùng phía bù nhau (180°)', 'Góc & Song song', '⏸️ So le - Đồng vị', 'Ngược lại, nếu một đường thẳng cắt hai đường thẳng mà có cặp góc so le trong (hoặc đồng vị) bằng nhau thì hai đường thẳng đó song song!', ['Hai góc so le trong có tổng bằng 90°', 'Hai góc trong cùng phía bằng nhau', 'Hai góc đối đỉnh có tổng bằng 180°']],
      ['Tổng ba góc của một Tam giác & Tam giác cân', 'Trong ΔABC: ∠A + ∠B + ∠C = 180° | Tam giác cân có 2 cạnh bên và 2 góc ở đáy bằng nhau', 'Góc trong Tam giác', '🔺 Tổng = 180°', 'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó.', ['Tổng ba góc tam giác bằng 360°', 'Một tam giác có thể có 2 góc vuông', 'Tam giác cân có 3 góc đều bằng 90°']],
      ['3 trường hợp bằng nhau của hai Tam giác thường', '1. Cạnh - Cạnh - Cạnh (c.c.c) | 2. Cạnh - Góc - Cạnh (c.g.c, góc xen giữa!) | 3. Góc - Cạnh - Góc (g.c.g)', 'Tam giác bằng nhau', '📐 c.c.c / c.g.c / g.c.g', 'Chú ý trong trường hợp (c.g.c), góc bằng nhau bắt buộc phải là GÓC XEN GIỮA hai cạnh tương ứng!', ['Trường hợp Góc - Góc - Góc (g.g.g) thì hai tam giác bằng nhau', 'Góc không cần xen giữa hai cạnh', 'Chỉ cần 2 cạnh bằng nhau là hai tam giác bằng nhau']],
      ['Trường hợp bằng nhau đặc biệt của hai Tam giác vuông', 'Cạnh huyền - Góc nhọn hoặc Cạnh huyền - Cạnh góc vuông', 'Tam giác bằng nhau', '📐 Tam giác vuông', 'Nhờ góc vuông đã bằng 90°, tam giác vuông có thêm 2 trường hợp đặc biệt liên quan đến Cạnh huyền.', ['Chỉ cần hai góc nhọn bằng nhau', 'Cạnh huyền ngắn hơn cạnh góc vuông', 'Không áp dụng được c.g.c']]
    ]
  },
  {
    id: 'math_g7_u3',
    subject: 'math',
    gradeNum: 7,
    unitName: 'Unit 3: Đa thức một biến & Bốn đường đồng quy trong Tam giác (Trọng tâm, Trực tâm)',
    description: 'Bậc, nghiệm của đa thức một biến, Bất đẳng thức tam giác và Trọng tâm, Trực tâm, Giao điểm phân giác/trung trực.',
    items: [
      ['Bất đẳng thức Tam giác (3 cạnh a, b, c)', '|b - c| < a < b + c (Độ dài một cạnh luôn lớn hơn hiệu và nhỏ hơn tổng hai cạnh kia)', 'Quan hệ trong Tam giác', '📏 |b-c| < a < b+c', 'Trong một tam giác, đối diện với cạnh lớn hơn là góc lớn hơn (và ngược lại).', ['Một cạnh có thể lớn hơn tổng hai cạnh kia', 'Bộ ba 2cm, 3cm, 6cm lập được một tam giác', 'Đối diện cạnh lớn hơn là góc nhỏ hơn']],
      ['Trọng tâm G của Tam giác (Giao điểm 3 đường Trung tuyến)', 'Cách mỗi đỉnh một khoảng bằng 2/3 độ dài đường trung tuyến đi qua đỉnh ấy (AG = 2/3 AM; GM = 1/3 AM)', '4 Đường đồng quy', '🎯 Trọng tâm 2/3', 'Đường trung tuyến nối từ đỉnh đến TRUNG ĐIỂM cạnh đối diện; 3 đường trung tuyến cắt nhau tại Trọng tâm G.', ['Trọng tâm là giao điểm 3 đường cao', 'AG = 1/2 AM', 'Trọng tâm cách đều 3 cạnh tam giác']],
      ['Trực tâm H (3 đường Cao), Tâm đường tròn ngoại tiếp (3 Trung trực) & Nội tiếp (3 Phân giác)', '3 đường Cao → Trực tâm | 3 Trung trực → Cách đều 3 ĐỈNH | 3 Phân giác → Cách đều 3 CẠNH', '4 Đường đồng quy', '🧭 4 Điểm đặc biệt', 'Mẹo nhớ cực chuẩn: Trung trực -> Cách đều 3 Đỉnh; Phân giác -> Cách đều 3 Cạnh; Cao -> Trực tâm; Trung tuyến -> Trọng tâm!', ['Giao điểm 3 phân giác cách đều 3 đỉnh', 'Giao điểm 3 trung trực là trực tâm', 'Đường cao nối đỉnh với trung điểm cạnh đối']],
      ['Nghiệm của Đa thức một biến P(x)', 'x = a là nghiệm của đa thức P(x) nếu tại đó giá trị của đa thức bằng 0: P(a) = 0', 'Đa thức một biến', '🔢 P(a) = 0', 'Bậc của đa thức một biến (khác đa thức không, đã thu gọn) là số mũ LỚN NHẤT của biến trong đa thức đó.', ['Nghiệm là giá trị làm P(x) = 1', 'Bậc của đa thức là hệ số lớn nhất', 'Đa thức x² + 1 có nghiệm thực']]
    ]
  },

  // --- LỚP 8 ---
  {
    id: 'math_g8_u1',
    subject: 'math',
    gradeNum: 8,
    unitName: 'Unit 1: 7 Hằng Đẳng Thức Đáng Nhớ & Phân Tích Đa Thức Thành Nhân Tử',
    description: 'Bình phương một tổng/hiệu, hiệu hai bình phương, lập phương và phân tích đa thức thành nhân tử (Toán 8).',
    items: [
      ['(a + b)² và (a - b)² (Bình phương của một tổng / một hiệu)', '(a + b)² = a² + 2ab + b² | (a - b)² = a² - 2ab + b²', 'Nhóm Bình phương', '🟦 (a±b)²', 'Đừng bao giờ quên hạng tử ±2ab ở giữa! Chú ý hạng tử cuối luôn là +b².', ['(a + b)² = a² + b²', '(a - b)² = a² - 2ab - b²', '(a - b)² = a² - b²']],
      ['a² - b² (Hiệu hai bình phương)', 'a² - b² = (a - b)(a + b)', 'Nhóm Bình phương', '✂️ (a-b)(a+b)', 'Ví dụ: x² - 9 = x² - 3² = (x - 3)(x + 3). Giúp tính nhẩm nhanh 101² - 99² = 2 × 200 = 400.', ['a² - b² = (a - b)²', 'a² + b² = (a + b)(a - b)', 'x² - 9 = (x - 9)(x + 9)']],
      ['a³ + b³ và a³ - b³ (Tổng và Hiệu hai lập phương)', 'a³ + b³ = (a + b)(a² - ab + b²) | a³ - b³ = (a - b)(a² + ab + b²)', 'Nhóm Lập phương', '🧊 a³ ± b³', 'Trong ngoặc thứ hai là "bình phương thiếu" (chỉ có ∓ab chứ KHÔNG có hệ số 2!).', ['a³ + b³ = (a + b)(a² - 2ab + b²)', 'a³ + b³ = (a + b)³', 'a³ - b³ = (a + b)(a² - ab + b²)']],
      ['(a + b)³ và (a - b)³ (Lập phương của một tổng / một hiệu)', '(a + b)³ = a³ + 3a²b + 3ab² + b³ | (a - b)³ = a³ - 3a²b + 3ab² - b³', 'Nhóm Lập phương', '🧱 (a±b)³', 'Hệ số khai triển bậc 3 theo tam giác Pascal là 1 - 3 - 3 - 1.', ['(a + b)³ = a³ + b³', '(a - b)³ = a³ - 3a²b - 3ab² - b³', '(a + b)³ = a³ + 2a²b + 2ab² + b³']]
    ]
  },
  {
    id: 'math_g8_u2',
    subject: 'math',
    gradeNum: 8,
    unitName: 'Unit 2: Phân thức đại số, Hàm số bậc nhất y = ax + b & Phương trình bậc nhất',
    description: 'Điều kiện xác định, rút gọn phân thức đại số, đồ thị hàm số y = ax + b và giải phương trình ax + b = 0.',
    items: [
      ['Điều kiện xác định & Tính chất cơ bản của Phân thức A/B', 'Phân thức A/B xác định khi mẫu thức B ≠ 0 | A/B = (A·M)/(B·M) (với M ≠ 0)', 'Phân thức Đại số', '➗ Mẫu B ≠ 0', 'Muốn rút gọn một phân thức, ta phân tích tử và mẫu thành nhân tử rồi chia cả tử và mẫu cho nhân tử chung!', ['Xác định khi tử thức A ≠ 0', 'Được rút gọn từng số hạng của tổng: (x+2)/x = 1+2', 'A/B + C/D = (A+C)/(B+D)']],
      ['Phương trình bậc nhất một ẩn ax + b = 0 (a ≠ 0)', 'Có nghiệm duy nhất x = -b / a', 'Phương trình & Hàm số', '🎯 x = -b/a', 'Khi chuyển một hạng tử từ vế này sang vế kia của phương trình, ta phải ĐỔI DẤU hạng tử đó!', ['Có nghiệm x = b / a', 'Có nghiệm x = -a / b', 'Luôn có 2 nghiệm']],
      ['Hàm số bậc nhất y = ax + b (a ≠ 0) & Hệ số góc a', 'Đồ thị là một đường thẳng có hệ số góc là a (Cắt trục tung Oy tại điểm có tung độ bằng b)', 'Phương trình & Hàm số', '📈 y = ax + b', 'Nếu a > 0 góc tạo bởi đường thẳng với trục Ox là góc nhọn; nếu a < 0 là góc tù.', ['Hệ số góc là b', 'Đồ thị là đường cong parabol', 'Luôn đi qua gốc tọa độ O(0;0) với mọi b']],
      ['Vị trí tương đối của hai đường thẳng d: y = ax + b và d’: y = a’x + b’', 'Song song (d // d’) khi a = a’ và b ≠ b’ | Cắt nhau khi a ≠ a’ | Trùng nhau khi a = a’ và b = b’', 'Phương trình & Hàm số', '⏸️ a = a’, b ≠ b’', 'Hai đường thẳng có cùng hệ số góc (a = a’) và tung độ gốc khác nhau (b ≠ b’) thì song song với nhau!', ['Song song khi a ≠ a’', 'Cắt nhau khi a = a’', 'Song song khi b = b’']]
    ]
  },
  {
    id: 'math_g8_u3',
    subject: 'math',
    gradeNum: 8,
    unitName: 'Unit 3: Tứ giác, Định lý Thalès, Đường trung bình & Tam giác đồng dạng',
    description: 'Dấu hiệu nhận biết Hình chữ nhật/Hình thoi/Hình vuông, Định lý Thalès, Đường trung bình và 3 trường hợp đồng dạng.',
    items: [
      ['Định lý Thalès trong Tam giác (ΔABC có B’C’ // BC)', 'AB’ / AB = AC’ / AC = B’C’ / BC (và AB’ / B’B = AC’ / C’C)', 'Thalès & Trung bình', '📐 Định lý Thalès', 'Đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ!', ['Chỉ đúng cho tam giác vuông', 'B’C’ không cần song song với BC', 'AB’ / BB’ = B’C’ / BC']],
      ['Đường trung bình của Tam giác & Tính chất Đường phân giác', 'Đường trung bình nối trung điểm 2 cạnh: Song song với cạnh thứ 3 và bằng NỬA cạnh ấy (MN = ½ BC)', 'Thalès & Trung bình', '📏 MN = ½ BC', 'Tính chất đường phân giác AD của ΔABC: DB / DC = AB / AC (chia cạnh đối diện thành 2 đoạn tỉ lệ với 2 cạnh kề).', ['Đường trung bình bằng cạnh đáy BC', 'Phân giác luôn đi qua trung điểm cạnh đáy', 'MN = 2 BC']],
      ['3 trường hợp Đồng dạng của hai Tam giác (ΔA’B’C’ ᔕ ΔABC theo tỉ số k)', '1. (c.c.c) tỉ lệ | 2. (c.g.c) tỉ lệ & góc xen giữa bằng nhau | 3. Góc - Góc (g.g: chỉ cần 2 cặp góc bằng nhau!)', 'Tam giác Đồng dạng', '🔺 Đồng dạng (g.g)', 'Lưu ý vàng: Tỉ số chu vi bằng tỉ số đồng dạng k, nhưng TỈ SỐ DIỆN TÍCH bằng BÌNH PHƯƠNG tỉ số đồng dạng (S’/S = k²)!', ['Tỉ số diện tích hai tam giác đồng dạng bằng k', 'Hai tam giác đồng dạng thì bằng nhau', 'Trường hợp (g.g) không chứng minh được đồng dạng']],
      ['Định lý Pythagore trong Tam giác vuông (cạnh góc vuông a, b; cạnh huyền c)', 'a² + b² = c² (Bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông)', 'Tứ giác & Pythagore', '📐 a² + b² = c²', 'Các bộ ba số Pythagore nguyên hay gặp: (3; 4; 5), (6; 8; 10), (5; 12; 13).', ['a + b = c', 'a² - b² = c²', 'a² + b² = c']]
    ]
  },

  // --- LỚP 9 ---
  {
    id: 'math_g9_u1',
    subject: 'math',
    gradeNum: 9,
    unitName: 'Unit 1: Hệ hai phương trình bậc nhất hai ẩn & Căn bậc hai, Căn bậc ba',
    description: 'Phương pháp Thế và Cộng đại số giải Hệ phương trình, cùng các phép biến đổi Căn thức bậc hai (Toán 9).',
    items: [
      ['Điều kiện xác định của √A và Hằng đẳng thức √(A²)', '√A xác định khi biểu thức trong căn A ≥ 0 | √(A²) = |A| (Bằng A nếu A ≥ 0; bằng -A nếu A < 0)', 'Căn thức Bậc hai', '√(A²) = |A|', 'Sai lầm phổ biến nhất cần tránh: quên dấu giá trị tuyệt đối khi đưa ra khỏi căn √(A²) = |A|!', ['√A xác định với mọi A', '√(A²) = A luôn luôn', '√(a + b) = √a + √b']],
      ['Khai phương một tích √(A·B) và một thương √(A/B) (với A ≥ 0, B > 0)', '√(A · B) = √A · √B | √(A / B) = √A / √B | Đưa thừa số ra ngoài dấu căn: √(A²·B) = |A|√B', 'Căn thức Bậc hai', '✖️ √A·√B = √(AB)', 'Ví dụ: √18 = √(9·2) = 3√2; trục căn thức ở mẫu: 1/(√a - √b) = (√a + √b)/(a - b).', ['√(A + B) = √A + √B', '√(A - B) = √A - √B', '√18 = 9√2']],
      ['Hai phương pháp giải Hệ hai phương trình bậc nhất hai ẩn {a₁x + b₁y = c₁; a₂x + b₂y = c₂}', '1. Phương pháp Thế (rút 1 ẩn theo ẩn kia) | 2. Phương pháp Cộng đại số (nhân hệ số rồi cộng/trừ vế theo vế để khử 1 ẩn)', 'Hệ Phương trình', '🔗 Thế & Cộng đại số', 'Sau khi tìm được 1 ẩn, thay ngược lại để tìm ẩn còn lại và kết luận nghiệm duy nhất là cặp (x; y).', ['Lấy hai phương trình nhân chéo nhau', 'Hệ phương trình luôn vô nghiệm', 'Chỉ giải được khi a₁ = a₂']],
      ['Căn bậc ba của một số thực a (Ký hiệu ³√a)', 'Là số x duy nhất sao cho x³ = a (Mọi số thực âm, dương hay 0 đều có duy nhất một căn bậc ba!)', 'Căn thức Bậc hai', '🧊 ³√(-8) = -2', 'Khác với căn bậc hai, căn bậc ba của số âm hoàn toàn xác định và là một số âm (VD: ³√(-27) = -3).', ['Không tồn tại căn bậc ba của số âm', '³√(-8) = ±2', '³√a chỉ xác định khi a ≥ 0']]
    ]
  },
  {
    id: 'math_g9_u2',
    subject: 'math',
    gradeNum: 9,
    unitName: 'Unit 2: Hàm số y = ax², Phương trình bậc hai ax² + bx + c = 0 & Định lý Viète',
    description: 'Đồ thị Parabol y = ax², công thức nghiệm Biệt thức Delta (Δ, Δ’) và ứng dụng Hệ thức Viète.',
    items: [
      ['Biệt thức Δ = b² - 4ac của Phương trình bậc hai ax² + bx + c = 0 (a ≠ 0)', 'Δ > 0: 2 nghiệm phân biệt x₁,₂ = (-b ± √Δ)/(2a) | Δ = 0: nghiệm kép x = -b/(2a) | Δ < 0: vô nghiệm', 'Phương trình Bậc hai', '🔺 Δ = b² - 4ac', 'Nếu b = 2b’ chẵn, có thể dùng biệt thức thu gọn Δ’ = b’² - ac với nghiệm x₁,₂ = (-b’ ± √Δ’)/a.', ['Δ = b² + 4ac', 'x₁,₂ = (b ± √Δ)/(2a)', 'Δ < 0 có 2 nghiệm âm']],
      ['Định lý Viète (khi phương trình ax² + bx + c = 0 có nghiệm, tức Δ ≥ 0)', 'Tổng hai nghiệm S = x₁ + x₂ = -b / a | Tích hai nghiệm P = x₁ · x₂ = c / a', 'Định lý Viète', '⚖️ S=-b/a, P=c/a', 'Từ Viète ta biến đổi được biểu thức đối xứng: x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂ = S² - 2P!', ['x₁ + x₂ = b / a và x₁·x₂ = -c / a', 'x₁ + x₂ = c / a', 'x₁² + x₂² = (x₁ + x₂)²']],
      ['Nhẩm nghiệm nhanh Phương trình bậc hai ax² + bx + c = 0', 'Nếu a + b + c = 0 ⇒ x₁ = 1; x₂ = c/a | Nếu a - b + c = 0 ⇒ x₁ = -1; x₂ = -c/a', 'Định lý Viète', '⚡ a+b+c = 0', 'Nếu a và c trái dấu (a · c < 0) thì Δ = b² - 4ac > 0 luôn dương, nên phương trình LUÔN có 2 nghiệm phân biệt trái dấu!', ['a + b + c = 0 ⇒ x₁ = -1; x₂ = -c/a', 'a - b + c = 0 ⇒ x₁ = 1; x₂ = c/a', 'a·c < 0 thì phương trình vô nghiệm']],
      ['Đồ thị Hàm số y = ax² (a ≠ 0) — Đường cong Parabol (P)', 'Đỉnh tại gốc tọa độ O(0;0), nhận trục tung Oy làm trục đối xứng (a > 0 bề lõm quay lên; a < 0 quay xuống)', 'Hàm số Parabol', '〰️ y = ax²', 'Khi tìm tọa độ giao điểm của Parabol (P): y = ax² và đường thẳng (d): y = mx + n, ta xét phương trình hoành độ giao điểm ax² = mx + n.', ['Là một đường thẳng đi qua O', 'Nhận trục hoành Ox làm trục đối xứng', 'Với a > 0 đồ thị nằm hoàn toàn dưới trục hoành']]
    ]
  },
  {
    id: 'math_g9_u3',
    subject: 'math',
    gradeNum: 9,
    unitName: 'Unit 3: Tỉ số Lượng giác của Góc nhọn & Hình học Đường tròn (Tiếp tuyến, Góc nội tiếp, Tứ giác nội tiếp)',
    description: 'Tỉ số lượng giác (sin, cos, tan, cot), Tiếp tuyến đường tròn, Góc ở tâm, Góc nội tiếp và Tứ giác nội tiếp.',
    items: [
      ['Tỉ số Lượng giác trong Tam giác vuông (Góc nhọn α)', 'sin α = Đối / Huyền | cos α = Kề / Huyền | tan α = Đối / Kề | cot α = Kề / Đối', 'Hệ thức Lượng giác', '📐 sin, cos, tan', 'Thơ nhớ: "Tìm sin lấy đối chia huyền / Cosin ta lấy kề liền chia ngay / Còn tan ta hãy tính liền: Đối trên kề dưới chia nhau ra liền!".', ['sin α = Kề / Huyền', 'tan α = Kề / Đối', 'cos α = Đối / Kề']],
      ['Tính chất hai góc Phụ nhau (α + β = 90°) & Hệ thức cơ bản', 'sin α = cos(90° - α) | tan α = cot(90° - α) | sin²α + cos²α = 1 | tan α · cot α = 1', 'Hệ thức Lượng giác', '🔗 sin²α+cos²α=1', 'Cạnh góc vuông = Cạnh huyền × sin(góc đối) = Cạnh huyền × cos(góc kề) = Cạnh góc vuông kia × tan(góc đối).', ['sin α = sin(90° - α)', 'sin²α - cos²α = 1', 'tan 45° = 0']],
      ['Tiếp tuyến của Đường tròn (O; R) & Tính chất Hai tiếp tuyến cắt nhau', 'Tiếp tuyến vuông góc với bán kính tại tiếp điểm (d ⊥ OM) | Hai tiếp tuyến cắt nhau tại A: AB = AC và AO là phân giác ∠BAC, OA là phân giác ∠BOC', 'Hình học Đường tròn', '⭕ Tiếp tuyến ⊥ R', 'Đường nối tâm OA chính là đường trung trực của đoạn thẳng nối hai tiếp điểm BC (OA ⊥ BC tại trung điểm H).', ['Tiếp tuyến cắt đường tròn tại 2 điểm', 'Hai tiếp tuyến cắt nhau luôn song song', 'OA song song với BC']],
      ['Góc ở tâm, Góc nội tiếp & Tứ giác nội tiếp Đường tròn', 'Góc nội tiếp bằng NỬA số đo cung bị chắn (và bằng nửa góc ở tâm cùng chắn 1 cung) | Tứ giác nội tiếp có tổng 2 góc đối diện bằng 180°', 'Hình học Đường tròn', '🎯 Nội tiếp 180°', 'Đặc biệt: Góc nội tiếp chắn nửa đường tròn (chắn đường kính) luôn là GÓC VUÔNG (90°)!', ['Góc nội tiếp bằng góc ở tâm cùng chắn 1 cung', 'Tứ giác nội tiếp có hai góc đối bằng nhau luôn', 'Góc nội tiếp chắn nửa đường tròn bằng 180°']]
    ]
  }
];

export const TOPIC_CATALOG: TopicCatalogPack[] = [
  ...ALL_UNIT_SEEDS,
  ...VIETNAMESE_AND_LITERATURE_UNITS
].map(buildUnitCatalogPack);

export function topicCatalogToLessonPack(topic: TopicCatalogPack): LessonPack {
  const isTimeUnit =
    topic.topic_id === 'eng_g4_u2' ||
    topic.unit_or_topic.toLowerCase().includes('time and daily routines');
  const presetGrammar = GRADE_4_GRAMMAR_BY_UNIT[topic.topic_id];

  return {
    lesson_id: topic.topic_id,
    meta: {
      subject: topic.subject,
      grade_or_age: topic.grade_or_age,
      textbook: topic.textbook,
      unit_or_topic: topic.unit_or_topic,
      theme_style: 'tactile-cartoon-2d',
      topic_summary_vi: topic.description,
      is_time_lesson: isTimeUnit
    },
    items: JSON.parse(JSON.stringify(topic.items)),
    train_tracks: JSON.parse(JSON.stringify(topic.train_tracks)),
    ...(presetGrammar ? { grammar_points: JSON.parse(JSON.stringify(presetGrammar)) } : {})
  };
}

export const INITIAL_SAVED_PACKS: LessonPack[] = TOPIC_CATALOG.map(topicCatalogToLessonPack);
