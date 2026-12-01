import { TrainTrack } from '../types/schema';

export type CompactItemSeed = [
  primary: string,
  secondary: string,
  bucket: string,
  badge: string,
  hint: string,
  distractors: [string, string, string]
];

export interface UnitSeed {
  id: string;
  subject: 'english' | 'chemistry' | 'math';
  gradeNum: number;
  unitName: string;
  description: string;
  items: CompactItemSeed[];
  tracks?: TrainTrack[];
}

/**
 * TRỌN BỘ 20 UNITS TIẾNG ANH 4 - GLOBAL SUCCESS (TẬP 1 & TẬP 2)
 * Mỗi Unit gồm đúng 12 mục từ vựng & mẫu câu trọng tâm chuẩn SGK Bộ GD&ĐT.
 */
export const GRADE_4_ENGLISH_UNITS: UnitSeed[] = [
  // ==========================================================================
  // UNIT 1: MY FRIENDS
  // ==========================================================================
  {
    id: 'eng_g4_u1',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 1: My friends',
    description: 'Tên các quốc gia (Where are you from? / Where is he/she from?) và tính từ chỉ tính cách bạn bè.',
    items: [
      ['Viet Nam', 'nước Việt Nam', 'Quốc gia (Countries)', '🇻🇳', '"I’m from Viet Nam" — Em đến từ đất nước Việt Nam.', ['Thailand', 'Malaysia', 'Singapore']],
      ['America', 'nước Mỹ (Hoa Kỳ)', 'Quốc gia (Countries)', '🇺🇸', '"He’s from America" — Bạn ấy đến từ nước Mỹ.', ['Australia', 'Britain', 'Canada']],
      ['Australia', 'nước Úc (Ô-xtrây-li-a)', 'Quốc gia (Countries)', '🇦🇺', '"She’s from Australia" — Đất nước của chuột túi Kangaroo.', ['America', 'Britain', 'Austria']],
      ['Britain', 'nước Anh (Vương quốc Anh)', 'Quốc gia (Countries)', '🇬🇧', '"I’m from Britain" — Đất nước của tháp đồng hồ Big Ben.', ['America', 'Australia', 'Brazil']],
      ['Japan', 'nước Nhật Bản', 'Quốc gia (Countries)', '🇯🇵', '"Akiko is from Japan" — Đất nước mặt trời mọc.', ['China', 'Korea', 'Thailand']],
      ['Malaysia', 'nước Ma-lai-xi-a', 'Quốc gia (Countries)', '🇲🇾', '"Hakim is from Malaysia" — Một quốc gia Đông Nam Á.', ['Singapore', 'Thailand', 'Indonesia']],
      ['Singapore', 'nước Xin-ga-po', 'Quốc gia (Countries)', '🇸🇬', '"She’s from Singapore" — Quốc đảo sư tử biển ở Đông Nam Á.', ['Malaysia', 'Thailand', 'Japan']],
      ['Thailand', 'nước Thái Lan', 'Quốc gia (Countries)', '🇹🇭', '"Malee is from Thailand" — Đất nước chùa Vàng Đông Nam Á.', ['Viet Nam', 'Laos', 'Malaysia']],
      ['friendly', 'thân thiện, hòa đồng', 'Tính cách (Personality)', '😊', '"My new friend is very friendly" — Tính từ chỉ sự thân thiện.', ['helpful', 'clever', 'shy']],
      ['helpful', 'hay giúp đỡ người khác', 'Tính cách (Personality)', '🤝', '"She is helpful" — Luôn sẵn sàng giúp đỡ bạn bè, thầy cô.', ['friendly', 'funny', 'lazy']],
      ['clever', 'thông minh, lanh lợi', 'Tính cách (Personality)', '💡', '"He’s clever" — Nhanh trí, thông minh trong học tập.', ['careful', 'quiet', 'kind']],
      ['kind', 'tốt bụng, tử tế', 'Tính cách (Personality)', '💝', '"They are kind and friendly" — Tốt bụng với mọi người.', ['strict', 'noisy', 'busy']]
    ]
  },

  // ==========================================================================
  // UNIT 2: TIME AND DAILY ROUTINES
  // ==========================================================================
  {
    id: 'eng_g4_u2',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 2: Time and daily routines',
    description: 'Cách nói giờ giấc (What time is it?) và các hoạt động sinh hoạt hằng ngày (What time do you...?).',
    items: [
      ['get up', 'thức dậy', 'Hoạt động buổi sáng', '⏰', '"I get up at six o’clock" — Thức dậy rời khỏi giường vào buổi sáng.', ['go to bed', 'have lunch', 'watch TV']],
      ['wash my face', 'rửa mặt', 'Hoạt động buổi sáng', '🫧', '"I wash my face every morning" — Rửa mặt sạch sẽ sau khi ngủ dậy.', ['wash the clothes', 'clean the floor', 'cook meals']],
      ['brush my teeth', 'đánh răng', 'Hoạt động buổi sáng', '🪥', '"I brush my teeth twice a day" — Đánh răng sáng và tối.', ['comb my hair', 'wash my hands', 'have a bath']],
      ['have breakfast', 'ăn bữa sáng', 'Bữa ăn & Đi học', '🍳', '"I have breakfast at six thirty" — Ăn sáng trước khi đi học.', ['have lunch', 'have dinner', 'cook dinner']],
      ['go to school', 'đi học (đến trường)', 'Bữa ăn & Đi học', '🎒', '"I go to school at seven o’clock" — Đến trường đi học.', ['go home', 'go to bed', 'go shopping']],
      ['have lunch', 'ăn bữa trưa', 'Bữa ăn & Đi học', '🍱', '"I have lunch at eleven thirty" — Ăn bữa trưa.', ['have breakfast', 'have dinner', 'have a picnic']],
      ['have dinner', 'ăn bữa tối', 'Buổi tối (Evening)', '🍲', '"My family has dinner at seven p.m." — Ăn bữa tối cùng gia đình.', ['have breakfast', 'have lunch', 'drink milk']],
      ['do homework', 'làm bài tập về nhà', 'Buổi tối (Evening)', '📝', '"I do my homework in the evening" — Làm bài tập về nhà.', ['do housework', 'do morning exercise', 'do yoga']],
      ['watch TV', 'xem ti-vi', 'Buổi tối (Evening)', '📺', '"I watch TV with my parents at eight" — Xem truyền hình giải trí.', ['listen to music', 'read a book', 'play games']],
      ['go to bed', 'đi ngủ', 'Buổi tối (Evening)', '🛌', '"I go to bed at nine forty-five" — Lên giường đi ngủ.', ['get up', 'go to school', 'wake up']],
      ['six fifteen', '6 giờ 15 phút (6:15)', 'Giờ giấc (Time)', '🕕', '"At six fifteen" — Số giờ đọc trước (six), số phút đọc sau (fifteen).', ['six thirty', 'six forty-five', 'five fifteen']],
      ['seven thirty', '7 giờ 30 phút (7:30 / 7 rưỡi)', 'Giờ giấc (Time)', '🕢', '"It’s seven thirty" — 7 giờ 30 phút (thirty = 30).', ['seven fifteen', 'seven forty-five', 'eight thirty']]
    ]
  },

  // ==========================================================================
  // UNIT 3: MY WEEK
  // ==========================================================================
  {
    id: 'eng_g4_u3',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 3: My week',
    description: '7 thứ trong tuần (What day is it today?) và hoạt động theo từng ngày (What do you do on Mondays?).',
    items: [
      ['Monday', 'thứ Hai', 'Các thứ trong tuần (Days)', '📅', '"On Mondays, I study at school" — Luôn dùng giới từ ON trước các thứ trong tuần.', ['Tuesday', 'Sunday', 'Month']],
      ['Tuesday', 'thứ Ba', 'Các thứ trong tuần (Days)', '📅', '"Today is Tuesday" — Ngày thứ Ba trong tuần (chú ý phân biệt với Thursday!).', ['Thursday', 'Wednesday', 'Saturday']],
      ['Wednesday', 'thứ Tư', 'Các thứ trong tuần (Days)', '📅', '"It’s Wednesday" — Chữ d ở giữa câm, đọc là /ˈwenzdeɪ/.', ['Tuesday', 'Thursday', 'Friday']],
      ['Thursday', 'thứ Năm', 'Các thứ trong tuần (Days)', '📅', '"On Thursdays" — Ngày thứ Năm (bắt đầu bằng âm /θ/ Th-).', ['Tuesday', 'Wednesday', 'Saturday']],
      ['Friday', 'thứ Sáu', 'Các thứ trong tuần (Days)', '📅', '"It’s Friday today" — Ngày đi học cuối tuần từ thứ Hai đến thứ Sáu.', ['Monday', 'Thursday', 'Sunday']],
      ['Saturday', 'thứ Bảy', 'Cuối tuần (Weekend)', '🎉', '"On Saturdays, I go to the bookshop" — Ngày nghỉ cuối tuần thứ Bảy.', ['Sunday', 'Friday', 'Wednesday']],
      ['Sunday', 'Chủ nhật', 'Cuối tuần (Weekend)', '☀️', '"On Sundays, I stay at home" — Ngày Chủ nhật cuối tuần.', ['Saturday', 'Monday', 'Tuesday']],
      ['study at school', 'học tập ở trường', 'Hoạt động trong tuần', '🏫', '"I study at school from Monday to Friday" — Học ở trường.', ['stay at home', 'go to the park', 'visit my grandparents']],
      ['do housework', 'làm việc nhà', 'Hoạt động trong tuần', '🧹', '"I do housework on Saturdays" — Phụ bố mẹ dọn dẹp việc nhà.', ['do homework', 'do puzzles', 'do gymnastics']],
      ['listen to music', 'nghe nhạc', 'Hoạt động trong tuần', '🎧', '"I listen to music in the afternoon" — Luôn có giới từ "to": listen to music.', ['watch TV', 'play the piano', 'sing a song']],
      ['go to the bookshop', 'đi nhà sách (hiệu sách)', 'Hoạt động trong tuần', '📚', '"I go to the bookshop on Sundays" — Đi hiệu sách mua truyện và đồ dùng.', ['go to school', 'go to bed', 'go swimming']],
      ['visit my grandparents', 'thăm ông bà', 'Hoạt động trong tuần', '👵', '"I visit my grandparents at the weekend" — Đến thăm ông bà.', ['help my parents', 'play with friends', 'study at school']]
    ]
  },

  // ==========================================================================
  // UNIT 4: MY BIRTHDAY PARTY
  // ==========================================================================
  {
    id: 'eng_g4_u4',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 4: My birthday party',
    description: 'Các tháng sinh nhật (When’s your birthday? - It’s in...) và đồ ăn thức uống trong bữa tiệc (What would you like to eat/drink?).',
    items: [
      ['January', 'tháng Một (tháng Giêng)', 'Các tháng (Months)', '🗓️', '"My birthday is in January" — Dùng giới từ IN trước tên các tháng.', ['February', 'June', 'July']],
      ['February', 'tháng Hai', 'Các tháng (Months)', '🗓️', '"It’s in February" — Tháng ngắn nhất trong năm (28 hoặc 29 ngày).', ['January', 'March', 'April']],
      ['March', 'tháng Ba', 'Các tháng (Months)', '🗓️', '"Her birthday is in March" — Tháng Ba mùa xuân.', ['May', 'April', 'June']],
      ['April', 'tháng Tư', 'Các tháng (Months)', '🗓️', '"His birthday is in April" — Tháng Tư.', ['August', 'March', 'May']],
      ['May', 'tháng Năm', 'Các tháng (Months)', '🗓️', '"It’s in May" — Tháng Năm bắt đầu mùa hè.', ['March', 'June', 'July']],
      ['June', 'tháng Sáu (Tháng Quốc tế Thiếu nhi)', 'Các tháng (Months)', '🗓️', '"Children’s Day is in June" — Tháng Sáu.', ['July', 'January', 'May']],
      ['July', 'tháng Bảy', 'Các tháng (Months)', '🗓️', '"My birthday is in July" — Tháng Bảy mùa hè.', ['June', 'January', 'August']],
      ['August', 'tháng Tám', 'Các tháng (Months)', '🗓️', '"It’s in August" — Tháng Tám mùa thu tựu trường.', ['April', 'October', 'March']],
      ['chips', 'khoai tây chiên', 'Đồ ăn tiệc (Food)', '🍟', '"I’d like some chips, please" — Món khoai tây chiên giòn.', ['grapes', 'jam', 'bread']],
      ['grapes', 'nho tươi (những quả nho)', 'Đồ ăn tiệc (Food)', '🍇', '"Would you like some grapes?" — Chùm nho tươi ngọt.', ['chips', 'apples', 'peaches']],
      ['jam', 'mứt trái cây (ăn kèm bánh mì)', 'Đồ ăn tiệc (Food)', '🍓', '"Some bread and strawberry jam" — Mứt hoa quả.', ['juice', 'jelly', 'milk']],
      ['lemonade', 'nước chanh', 'Đồ uống tiệc (Drinks)', '🍋', '"I’d like some lemonade to drink" — Nước chanh tươi mát.', ['orange juice', 'milk tea', 'mineral water']]
    ]
  },

  // ==========================================================================
  // UNIT 5: THINGS WE CAN DO
  // ==========================================================================
  {
    id: 'eng_g4_u5',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 5: Things we can do',
    description: 'Các kỹ năng vận động, nghệ thuật và cấu trúc hỏi năng lực (Can you...? - Yes, I can / No, I can’t, but I can...).',
    items: [
      ['ride a bike', 'đi xe đạp', 'Vận động & Thể thao', '🚲', '"I can ride a bike" — Kỹ năng đạp xe hai bánh.', ['ride a horse', 'drive a car', 'fly a kite']],
      ['ride a horse', 'cưỡi ngựa', 'Vận động & Thể thao', '🐎', '"Can you ride a horse? - No, I can’t" — Cưỡi ngựa.', ['ride a bike', 'roller skate', 'feed a cat']],
      ['roller skate', 'trượt pa-tanh', 'Vận động & Thể thao', '🛼', '"She can roller skate very well" — Trượt giày pa-tanh có bánh xe.', ['ice skate', 'skip rope', 'play badminton']],
      ['swim', 'bơi lội', 'Vận động & Thể thao', '🏊', '"He can swim in the pool" — Kỹ năng bơi dưới nước.', ['run', 'jump', 'climb']],
      ['skip', 'nhảy dây', 'Vận động & Thể thao', '縄', '"Can she skip? - Yes, she can" — Nhảy dây ở sân trường.', ['swim', 'skate', 'sing']],
      ['fly a kite', 'thả diều', 'Vận động & Thể thao', '🪁', '"We can fly a kite in the field" — Thả diều.', ['ride a bike', 'make a plane', 'throw a ball']],
      ['play the guitar', 'chơi đàn ghi-ta', 'Nghệ thuật & Kỹ năng', '🎸', 'Chơi nhạc cụ âm nhạc luôn có mạo từ "the": play the guitar.', ['play the piano', 'play football', 'play chess']],
      ['play the piano', 'đánh đàn pi-a-nô (dương cầm)', 'Nghệ thuật & Kỹ năng', '🎹', '"She can play the piano beautifully" — Chơi đàn dương cầm.', ['play the guitar', 'play badminton', 'listen to music']],
      ['cook', 'nấu ăn', 'Nghệ thuật & Kỹ năng', '🍳', '"My brother can cook meals" — Kỹ năng nấu nướng.', ['bake', 'wash', 'eat']],
      ['draw', 'vẽ tranh', 'Nghệ thuật & Kỹ năng', '🎨', '"Can you draw a cat? - Yes, I can" — Vẽ tranh mỹ thuật.', ['write', 'read', 'paint']],
      ['sing', 'ca hát', 'Nghệ thuật & Kỹ năng', '🎤', '"She can sing English songs" — Hát các bài hát.', ['dance', 'speak', 'listen']],
      ['dance', 'nhảy múa / khiêu vũ', 'Nghệ thuật & Kỹ năng', '💃', '"They can sing and dance" — Nhảy múa theo điệu nhạc.', ['sing', 'draw', 'cook']]
    ]
  },

  // ==========================================================================
  // UNIT 6: OUR SCHOOL FACILITIES
  // ==========================================================================
  {
    id: 'eng_g4_u6',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 6: Our school facilities',
    description: 'Vị trí trường học (Where’s your school?), các phòng chức năng, khuôn viên và số lượng phòng ở trường.',
    items: [
      ['mountains', 'vùng núi, dãy núi cao', 'Vị trí trường (Locations)', '⛰️', '"My school is in the mountains" — Trường nằm ở vùng núi cao.', ['village', 'city', 'town']],
      ['village', 'ngôi làng, làng quê', 'Vị trí trường (Locations)', '🏡', '"Our school is in the village" — Trường ở làng quê yên bình.', ['mountains', 'city', 'town']],
      ['city', 'thành phố lớn', 'Vị trí trường (Locations)', '🏙️', '"His school is in the city" — Trường ở trong thành phố.', ['town', 'village', 'countryside']],
      ['town', 'thị trấn, thị xã', 'Vị trí trường (Locations)', '🏘️', '"Her school is in the town" — Trường ở thị trấn.', ['city', 'village', 'mountains']],
      ['computer room', 'phòng tin học (máy tính)', 'Cơ sở vật chất (Facilities)', '💻', '"How many computer rooms are there?" — Phòng thực hành máy tính.', ['music room', 'art room', 'classroom']],
      ['library', 'thư viện trường', 'Cơ sở vật chất (Facilities)', '📚', '"There is one big library in my school" — Thư viện đọc sách.', ['bookshop', 'computer room', 'gym']],
      ['playground', 'sân chơi trường học', 'Cơ sở vật chất (Facilities)', '🛝', '"There is a large playground" — Sân trường rộng để vui chơi.', ['garden', 'park', 'yard']],
      ['garden', 'vườn trường', 'Cơ sở vật chất (Facilities)', '🌻', '"There are two small gardens at our school" — Vườn cây hoa của trường.', ['playground', 'farm', 'forest']],
      ['building', 'tòa nhà học tập', 'Cơ sở vật chất (Facilities)', '🏢', '"How many buildings are there at your school? - There are three."', ['house', 'bridge', 'tower']],
      ['classroom', 'phòng học chính', 'Cơ sở vật chất (Facilities)', '🏫', '"There are twenty-four classrooms" — Các phòng học văn hóa.', ['bedroom', 'living room', 'kitchen']],
      ['music room', 'phòng âm nhạc', 'Cơ sở vật chất (Facilities)', '🎵', '"The music room has a piano and guitars" — Phòng học môn Âm nhạc.', ['computer room', 'art room', 'library']],
      ['art room', 'phòng mỹ thuật', 'Cơ sở vật chất (Facilities)', '🖼️', '"We draw pictures in the art room" — Phòng học vẽ mỹ thuật.', ['music room', 'computer room', 'playground']]
    ]
  },

  // ==========================================================================
  // UNIT 7: OUR TIMETABLES
  // ==========================================================================
  {
    id: 'eng_g4_u7',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 7: Our timetables',
    description: 'Các môn học trong thời khóa biểu (What subjects do you have today? / When do you have...?).',
    items: [
      ['timetable', 'thời khóa biểu', 'Thời khóa biểu', '📋', '"Look at our new timetable!" — Bảng lịch học các môn trong tuần.', ['calendar', 'notebook', 'blackboard']],
      ['subject', 'môn học', 'Thời khóa biểu', '📖', '"What subjects do you have today?" — Các môn học ở trường.', ['object', 'lesson', 'teacher']],
      ['Vietnamese', 'môn Tiếng Việt', 'Môn Ngữ văn & Xã hội', '🇻🇳', '"I have Vietnamese every school day" — Môn Tiếng Việt (luôn viết hoa chữ V).', ['English', 'History', 'Music']],
      ['English', 'môn Tiếng Anh', 'Môn Ngữ văn & Xã hội', '🇬🇧', '"When do you have English? - On Mondays and Thursdays."', ['Vietnamese', 'French', 'Science']],
      ['History and Geography', 'môn Lịch sử và Địa lý', 'Môn Ngữ văn & Xã hội', '🌍', '"We have History and Geography on Wednesdays" — Môn Lịch sử & Địa lý Lớp 4.', ['Science', 'Maths', 'Vietnamese']],
      ['Maths', 'môn Toán', 'Môn Tự nhiên & Công nghệ', '🔢', '"I have Maths on Mondays, Tuesdays and Fridays" — Môn Toán học.', ['Science', 'IT', 'English']],
      ['Science', 'môn Khoa học', 'Môn Tự nhiên & Công nghệ', '🔬', '"We learn about water, air and plants in Science" — Môn Khoa học Lớp 4.', ['Maths', 'History', 'Art']],
      ['IT', 'môn Tin học (Công nghệ thông tin)', 'Môn Tự nhiên & Công nghệ', '🖥️', '"We study IT in the computer room" — Môn Tin học (Information Technology).', ['PE', 'Art', 'Music']],
      ['Music', 'môn Âm nhạc', 'Môn Nghệ thuật & Thể chất', '🎶', '"We sing songs in Music class" — Môn Âm nhạc.', ['Art', 'PE', 'English']],
      ['Art', 'môn Mỹ thuật', 'Môn Nghệ thuật & Thể chất', '🎨', '"I have Art on Fridays" — Môn Mỹ thuật.', ['Music', 'Science', 'Maths']],
      ['PE', 'môn Thể dục (Giáo dục thể chất)', 'Môn Nghệ thuật & Thể chất', '🏃', '"We exercise in the playground in PE class" — Môn Thể dục (Physical Education).', ['IT', 'Art', 'Music']],
      ['Ethics', 'môn Đạo đức', 'Môn Ngữ văn & Xã hội', '🌱', '"We learn to be kind and helpful in Ethics" — Môn Đạo đức ở tiểu học.', ['Science', 'Maths', 'IT']]
    ]
  },

  // ==========================================================================
  // UNIT 8: MY FAVOURITE SUBJECTS
  // ==========================================================================
  {
    id: 'eng_g4_u8',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 8: My favourite subjects',
    description: 'Môn học yêu thích (What’s your favourite subject?) và lý do yêu thích gắn với ước mơ nghề nghiệp (Why do you like...? - Because I want to be...).',
    items: [
      ['favourite subject', 'môn học yêu thích nhất', 'Mẫu câu & Từ khóa', '⭐', '"What’s your favourite subject? - It’s English." — Môn học em thích nhất.', ['difficult subject', 'new timetable', 'school facility']],
      ['why', 'tại sao (từ để hỏi lý do)', 'Mẫu câu & Từ khóa', '❓', '"Why do you like Maths?" — Hỏi bằng Why thì trả lời bằng Because!', ['when', 'where', 'what']],
      ['because', 'bởi vì (liên từ trả lời lý do)', 'Mẫu câu & Từ khóa', '💬', '"Because I want to be a painter" — Trả lời nguyên nhân cho câu hỏi Why.', ['but', 'and', 'or']],
      ['painter', 'họa sĩ vẽ tranh', 'Ước mơ nghề nghiệp (Jobs)', '🧑‍🎨', '"I like Art because I want to be a painter" — Họa sĩ.', ['singer', 'writer', 'dancer']],
      ['English teacher', 'giáo viên dạy Tiếng Anh', 'Ước mơ nghề nghiệp (Jobs)', '👩‍🏫', '"I like English because I want to be an English teacher" (dùng mạo từ AN trước nguyên âm E!).', ['maths teacher', 'IT teacher', 'painter']],
      ['maths teacher', 'giáo viên dạy Toán', 'Ước mơ nghề nghiệp (Jobs)', '📐', '"He likes Maths because he wants to be a maths teacher."', ['English teacher', 'IT teacher', 'scientist']],
      ['IT teacher', 'giáo viên dạy Tin học', 'Ước mơ nghề nghiệp (Jobs)', '💻', '"She likes IT because she wants to be an IT teacher" (dùng mạo từ AN trước I!).', ['maths teacher', 'painter', 'singer']],
      ['singer', 'ca sĩ', 'Ước mơ nghề nghiệp (Jobs)', '🎤', '"I like Music because I want to be a singer" — Ca sĩ biểu diễn âm nhạc.', ['painter', 'actor', 'nurse']],
      ['scientist', 'nhà khoa học', 'Ước mơ nghề nghiệp (Jobs)', '🔬', '"I like Science because I want to be a scientist" — Nhà nghiên cứu khoa học.', ['painter', 'farmer', 'driver']],
      ['draw pictures', 'vẽ tranh (trong giờ Mỹ thuật)', 'Hoạt động môn học', '🖼️', '"I like Art because I like drawing pictures."', ['sing songs', 'read stories', 'do sums']],
      ['solve maths problems', 'giải các bài toán', 'Hoạt động môn học', '🧮', '"We solve maths problems in Maths lessons" — Giải bài tập Toán.', ['write stories', 'paint flowers', 'play sports']],
      ['read English stories', 'đọc truyện tiếng Anh', 'Hoạt động môn học', '📘', '"I like reading English stories in my free time."', ['solve problems', 'draw maps', 'run fast']]
    ]
  },

  // ==========================================================================
  // UNIT 9: OUR SPORTS DAY
  // ==========================================================================
  {
    id: 'eng_g4_u9',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 9: Our sports day',
    description: '4 tháng cuối năm (September – December), Ngày hội Thể thao (Is your sports day in...?) và các môn thi đấu.',
    items: [
      ['September', 'tháng Chín (Tháng khai giảng)', 'Các tháng cuối năm', '🗓️', '"Our school year starts in September" — Tháng Chín.', ['October', 'November', 'December']],
      ['October', 'tháng Mười', 'Các tháng cuối năm', '🗓️', '"Is your sports day in October? - Yes, it is." — Tháng Mười.', ['September', 'November', 'August']],
      ['November', 'tháng Mười một (Tháng Tri ân Thầy Cô 20/11)', 'Các tháng cuối năm', '🗓️', '"Teachers’ Day is in November" — Tháng 11.', ['October', 'December', 'September']],
      ['December', 'tháng Mười hai (Tháng cuối năm)', 'Các tháng cuối năm', '🗓️', '"Our sports day is in December" — Tháng 12.', ['November', 'January', 'October']],
      ['sports day', 'ngày hội thể thao của trường', 'Sự kiện & Môn thi đấu', '🏅', '"When’s your sports day? - It’s in November." — Hội khỏe / Ngày hội thể thao.', ['birthday party', 'summer holiday', 'music festival']],
      ['play badminton', 'đánh cầu lông', 'Sự kiện & Môn thi đấu', '🏸', '"What do you do on sports day? - I play badminton." (môn thể thao KHÔNG có "the").', ['play basketball', 'play football', 'play table tennis']],
      ['play basketball', 'chơi bóng rổ', 'Sự kiện & Môn thi đấu', '🏀', '"The boys play basketball in the school gym" — Chơi bóng rổ.', ['play football', 'play volleyball', 'play badminton']],
      ['play football', 'đá bóng (bóng đá)', 'Sự kiện & Môn thi đấu', '⚽', '"They play football in the playground on sports day."', ['play basketball', 'play tennis', 'play chess']],
      ['play table tennis', 'đánh bóng bàn', 'Sự kiện & Môn thi đấu', '🏓', '"She plays table tennis very well" — Môn bóng bàn.', ['play badminton', 'play tennis', 'play volleyball']],
      ['play tug of war', 'chơi kéo co', 'Sự kiện & Môn thi đấu', '🪢', '"Our class plays tug of war on sports day" — Trò chơi kéo co tập thể.', ['skip rope', 'run a race', 'do high jump']],
      ['run a race', 'chạy thi điền kinh', 'Sự kiện & Môn thi đấu', '🏃‍♂️', '"He runs a 100-metre race on sports day" — Thi chạy đua.', ['ride a bike', 'swim in the sea', 'climb a tree']],
      ['win the match', 'chiến thắng trận đấu', 'Sự kiện & Môn thi đấu', '🏆', '"We hope to win the football match!" — Giành chiến thắng.', ['watch the game', 'start the race', 'join the club']]
    ]
  },

  // ==========================================================================
  // UNIT 10: OUR SUMMER HOLIDAYS
  // ==========================================================================
  {
    id: 'eng_g4_u10',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 10: Our summer holidays',
    description: 'Địa điểm kỳ nghỉ hè và thì Quá khứ đơn với động từ To Be (Where were you last summer? - I was at/in/on...).',
    items: [
      ['on the beach', 'ở trên bãi biển', 'Địa điểm nghỉ hè (Places)', '🏖️', '"I was on the beach last weekend" — Chú ý dùng giới từ ON: on the beach!', ['at the campsite', 'in the countryside', 'at the zoo']],
      ['at the campsite', 'ở khu cắm trại', 'Địa điểm nghỉ hè (Places)', '⛺', '"We were at the campsite yesterday" — Dùng giới từ AT: at the campsite.', ['on the beach', 'in the city', 'in the mountains']],
      ['in the countryside', 'ở miền quê (nông thôn)', 'Địa điểm nghỉ hè (Places)', '🌾', '"I was in the countryside with my grandparents" — Dùng giới từ IN: in the countryside.', ['on the beach', 'at the zoo', 'at school']],
      ['at the zoo', 'ở sở thú (vườn bách thú)', 'Địa điểm nghỉ hè (Places)', '🦁', '"They were at the zoo last Sunday" — Dùng giới từ AT: at the zoo.', ['at the cinema', 'on the farm', 'in the park']],
      ['Bangkok', 'thủ đô Băng Cốc (Thái Lan)', 'Thành phố Quốc tế', '🇹🇭', '"Were you in Bangkok last summer? - Yes, I was." (Dùng IN trước tên thành phố!).', ['London', 'Sydney', 'Tokyo']],
      ['London', 'thủ đô Luân Đôn (Nước Anh)', 'Thành phố Quốc tế', '🇬🇧', '"She was in London last month" — Thành phố Luân Đôn.', ['Bangkok', 'Sydney', 'Paris']],
      ['Sydney', 'thành phố Xít-ni (Nước Úc)', 'Thành phố Quốc tế', '🇦🇺', '"We were in Sydney last summer" — Thành phố nổi tiếng của Úc.', ['London', 'Tokyo', 'New York']],
      ['Tokyo', 'thủ đô Tô-ky-ô (Nhật Bản)', 'Thành phố Quốc tế', '🇯🇵', '"He was in Tokyo with his family" — Thủ đô Nhật Bản.', ['Bangkok', 'Seoul', 'Beijing']],
      ['yesterday', 'ngày hôm qua (dấu hiệu Quá khứ đơn)', 'Thời gian Quá khứ (Past)', '⏪', '"Where were you yesterday?" — Chỉ ngày hôm qua (dùng was/were).', ['today', 'tomorrow', 'now']],
      ['last weekend', 'cuối tuần trước', 'Thời gian Quá khứ (Past)', '📆', '"I was at the campsite last weekend" — Cuối tuần vừa qua.', ['this weekend', 'next weekend', 'every weekend']],
      ['last summer', 'mùa hè năm ngoái', 'Thời gian Quá khứ (Past)', '☀️', '"Where were you last summer?" — Kỳ nghỉ hè vừa qua.', ['next summer', 'every summer', 'last winter']],
      ['was / were', 'thì, là, ở (Quá khứ của am/is/are)', 'Thời gian Quá khứ (Past)', '🕰️', 'I/He/She/It đi với WAS; You/We/They đi với WERE!', ['am / is', 'do / does', 'can / will']]
    ]
  },

  // ==========================================================================
  // UNIT 11: MY HOME
  // ==========================================================================
  {
    id: 'eng_g4_u11',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 11: My home',
    description: 'Địa chỉ nơi ở (Where do you live? - I live in/at...) và tính từ miêu tả đường phố, ngôi nhà (What’s the street/place like?).',
    items: [
      ['street', 'đường phố (trong thị trấn/thành phố)', 'Địa chỉ nơi ở (Addresses)', '🛣️', '"I live in Tran Hung Dao Street" — Đường phố có vỉa hè và nhà cửa hai bên.', ['road', 'lane', 'village']],
      ['road', 'con đường (nối các khu vực)', 'Địa chỉ nơi ở (Addresses)', '🛤️', '"They live at 25 Quang Trung Road" — Có số nhà cụ thể ở đầu thì dùng giới từ AT!', ['street', 'avenue', 'bridge']],
      ['lane', 'ngõ, hẻm nhỏ', 'Địa chỉ nơi ở (Addresses)', '🏘️', '"She lives in Green Lane" — Con ngõ/hẻm nhỏ yên tĩnh.', ['street', 'highway', 'square']],
      ['flat', 'căn hộ chung cư (apartment)', 'Địa chỉ nơi ở (Addresses)', '🏢', '"My family lives in a flat on the fifth floor" — Căn hộ trong tòa chung cư.', ['cottage', 'villa', 'tent']],
      ['live in / live at', 'sống ở (IN + tên đường; AT + số nhà + tên đường)', 'Địa chỉ nơi ở (Addresses)', '📍', 'Quy tắc vàng: "live IN Quang Trung Road" nhưng "live AT 81 Quang Trung Road"!', ['live on floor', 'go to street', 'stay from']],
      ['busy', 'nhộn nhịp, đông đúc xe cộ', 'Đặc điểm nơi ở (Adjectives)', '🚕', '"What’s the street like? - It’s a busy street." — Đường phố đông đúc.', ['quiet', 'empty', 'slow']],
      ['quiet', 'yên tĩnh, thanh bình', 'Đặc điểm nơi ở (Adjectives)', '🍃', '"It’s a quiet village" — Yên tĩnh, trái nghĩa với noisy/busy.', ['noisy', 'busy', 'crowded']],
      ['noisy', 'ồn ào, náo nhiệt', 'Đặc điểm nơi ở (Adjectives)', '📢', '"The big road is very noisy" — Có nhiều tiếng ồn xe cộ.', ['quiet', 'peaceful', 'calm']],
      ['big', 'to lớn, rộng rãi', 'Đặc điểm nơi ở (Adjectives)', '🏛️', '"What’s the city like? - It’s big and busy." — Rộng lớn.', ['small', 'little', 'narrow']],
      ['small', 'nhỏ nhắn, xinh xắn', 'Đặc điểm nơi ở (Adjectives)', '🏡', '"It’s a small and quiet lane" — Nhỏ nhắn, trái nghĩa với big.', ['big', 'large', 'huge']],
      ['beautiful', 'đẹp đẽ, tươi đẹp', 'Đặc điểm nơi ở (Adjectives)', '🌸', '"My hometown is very beautiful" — Cảnh vật tươi đẹp.', ['polluted', 'dirty', 'dark']],
      ['modern', 'hiện đại', 'Đặc điểm nơi ở (Adjectives)', '🏙️', '"They live in a modern building in the city" — Hiện đại.', ['ancient', 'old', 'broken']]
    ]
  },

  // ==========================================================================
  // UNIT 12: JOBS
  // ==========================================================================
  {
    id: 'eng_g4_u12',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 12: Jobs',
    description: 'Nghề nghiệp của các thành viên trong gia đình (What does he/she do?) và nơi làm việc (Where does he/she work?).',
    items: [
      ['farmer', 'nông dân', 'Nghề nghiệp (Jobs)', '🧑‍🌾', '"What does your father do? - He’s a farmer." — Người nông dân.', ['worker', 'driver', 'actor']],
      ['nurse', 'y tá, điều dưỡng', 'Nghề nghiệp (Jobs)', '👩‍⚕️', '"My mother is a nurse" — Y tá chăm sóc bệnh nhân.', ['doctor', 'teacher', 'clerk']],
      ['actor', 'diễn viên (nam/nữ diễn viên)', 'Nghề nghiệp (Jobs)', '🎭', '"He’s a famous actor" (chú ý dùng mạo từ AN: an actor).', ['singer', 'dancer', 'painter']],
      ['office worker', 'nhân viên văn phòng', 'Nghề nghiệp (Jobs)', '🧑‍💼', '"She’s an office worker" (dùng AN trước nguyên âm O: an office worker!).', ['factory worker', 'shopkeeper', 'policeman']],
      ['factory worker', 'công nhân nhà máy', 'Nghề nghiệp (Jobs)', '👷', '"My uncle is a factory worker" — Công nhân làm việc trong nhà máy.', ['office worker', 'farmer', 'builder']],
      ['policeman', 'chiến sĩ công an / cảnh sát', 'Nghề nghiệp (Jobs)', '👮', '"His brother is a policeman" — Cảnh sát giữ gìn trật tự.', ['firefighter', 'postman', 'pilot']],
      ['on a farm', 'ở trên nông trại (trang trại)', 'Nơi làm việc (Workplaces)', '🚜', '"A farmer works on a farm" — Lưu ý dùng giới từ ON: on a farm!', ['in a hospital', 'in an office', 'at school']],
      ['in a hospital', 'ở trong bệnh viện', 'Nơi làm việc (Workplaces)', '🏥', '"Doctors and nurses work in a hospital" — Làm việc tại bệnh viện.', ['in a factory', 'on a farm', 'at home']],
      ['at a nursing home', 'ở tại viện dưỡng lão', 'Nơi làm việc (Workplaces)', '🏡', '"She’s a nurse. She works at a nursing home" — Viện chăm sóc người cao tuổi.', ['at a school', 'in a factory', 'in a shop']],
      ['in a factory', 'ở trong nhà máy / xí nghiệp', 'Nơi làm việc (Workplaces)', '🏭', '"A factory worker works in a factory" — Nhà máy sản xuất.', ['in an office', 'on a farm', 'in a hospital']],
      ['at a primary school', 'ở trường tiểu học', 'Nơi làm việc (Workplaces)', '🏫', '"My aunt is a teacher at a primary school" — Trường tiểu học (Lớp 1–5).', ['at a nursing home', 'in a bank', 'on a farm']],
      ['in an office', 'ở trong văn phòng công ty', 'Nơi làm việc (Workplaces)', '🏢', '"An office worker works in an office" — Văn phòng làm việc.', ['in a factory', 'in a kitchen', 'on a field']]
    ]
  },

  // ==========================================================================
  // UNIT 13: APPEARANCE
  // ==========================================================================
  {
    id: 'eng_g4_u13',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 13: Appearance',
    description: 'Miêu tả ngoại hình vóc dáng (What does he/she look like? - He’s/She’s...) và khuôn mặt, mái tóc (He/She has...).',
    items: [
      ['tall', 'cao ráo (dùng với is/am/are)', 'Vóc dáng (He/She IS...)', '🦒', '"What does your brother look like? - He’s tall." — Đi với động từ TO BE (is tall).', ['short', 'long', 'round']],
      ['short', 'thấp, lùn (hoặc tóc ngắn)', 'Vóc dáng (He/She IS...)', '🧒', '"She’s short" (vóc dáng thấp) hoặc "She has short hair" (tóc ngắn).', ['tall', 'slim', 'high']],
      ['slim', 'mảnh mai, thon gọn', 'Vóc dáng (He/She IS...)', '🩰', '"My sister is tall and slim" — Dáng người thon gọn (dùng với TO BE: is slim).', ['big', 'heavy', 'round']],
      ['big', 'to lớn, vạm vỡ', 'Vóc dáng (He/She IS...)', '🐻', '"My father is tall and big" — Dáng người cao lớn.', ['slim', 'thin', 'little']],
      ['long hair', 'mái tóc dài (dùng với have/has)', 'Khuôn mặt & Tóc (He/She HAS...)', '👩', '"She has long hair" — Với danh từ chỉ bộ phận cơ thể, ta dùng HAVE/HAS (không dùng is!).', ['short hair', 'big eyes', 'round face']],
      ['short hair', 'mái tóc ngắn', 'Khuôn mặt & Tóc (He/She HAS...)', '👦', '"He has short black hair" — Bạn nam có mái tóc ngắn.', ['long hair', 'round face', 'small nose']],
      ['curly hair', 'mái tóc xoăn', 'Khuôn mặt & Tóc (He/She HAS...)', '👩‍🦱', '"My mother has curly hair" — Mái tóc uốn xoăn.', ['straight hair', 'long legs', 'big ears']],
      ['straight hair', 'mái tóc thẳng', 'Khuôn mặt & Tóc (He/She HAS...)', '👱‍♀️', '"She has long straight hair" — Mái tóc suôn thẳng.', ['curly hair', 'round face', 'blue eyes']],
      ['a round face', 'khuôn mặt tròn bầu bĩnh', 'Khuôn mặt & Tóc (He/She HAS...)', '🌝', '"My baby sister has a round face" — Có mạo từ "a" trước danh từ đếm được số ít (a round face).', ['an oval face', 'long hair', 'big eyes']],
      ['an oval face', 'khuôn mặt trái xoan', 'Khuôn mặt & Tóc (He/She HAS...)', '🥚', '"My teacher has an oval face" — Khuôn mặt hình trái xoan thanh tú.', ['a round face', 'short hair', 'big hands']],
      ['big eyes', 'đôi mắt to tròn', 'Khuôn mặt & Tóc (He/She HAS...)', '👀', '"She has big brown eyes" — Danh từ số nhiều (eyes) không có "a".', ['small eyes', 'a big nose', 'a round face']],
      ['look like', 'trông như thế nào (hỏi ngoại hình)', 'Khuôn mặt & Tóc (He/She HAS...)', '🪞', '"What does he look like?" — Câu hỏi về đặc điểm ngoại hình bên ngoài.', ['would like', 'like doing', 'look after']]
    ]
  },

  // ==========================================================================
  // UNIT 14: DAILY ACTIVITIES
  // ==========================================================================
  {
    id: 'eng_g4_u14',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 14: Daily activities',
    description: 'Các buổi trong ngày (When do you watch TV?) và các công việc nhà phụ giúp gia đình (What do you do in the morning?).',
    items: [
      ['in the morning', 'vào buổi sáng', 'Các buổi trong ngày (Time)', '🌅', '"I clean the floor in the morning" — Dùng giới từ IN cho các buổi sáng, chiều, tối!', ['in the afternoon', 'in the evening', 'at noon']],
      ['at noon', 'vào buổi trưa (12 giờ trưa)', 'Các buổi trong ngày (Time)', '☀️', '"We have lunch at noon" — Riêng buổi trưa (noon) và ban đêm (night) dùng giới từ AT!', ['in the morning', 'in the afternoon', 'in the evening']],
      ['in the afternoon', 'vào buổi chiều', 'Các buổi trong ngày (Time)', '🌤️', '"I wash the clothes in the afternoon" — Vào buổi chiều.', ['in the morning', 'in the evening', 'at night']],
      ['in the evening', 'vào buổi tối', 'Các buổi trong ngày (Time)', '🌙', '"I read books in the evening" — Vào buổi tối.', ['in the morning', 'at noon', 'in the afternoon']],
      ['clean the floor', 'lau nhà / quét sàn nhà', 'Việc nhà (Housework)', '🧹', '"I clean the floor every afternoon" — Quét và lau sàn nhà sạch sẽ.', ['wash the clothes', 'wash the dishes', 'cook meals']],
      ['wash the clothes', 'giặt quần áo', 'Việc nhà (Housework)', '🧺', '"My sister washes the clothes at the weekend" — Giặt giũ quần áo.', ['wash the dishes', 'clean the floor', 'make the bed']],
      ['wash the dishes', 'rửa bát đĩa', 'Việc nhà (Housework)', '🍽️', '"I wash the dishes after dinner" — Rửa chén bát sau bữa ăn.', ['wash the clothes', 'wash my face', 'cook dinner']],
      ['help with the cooking', 'phụ giúp nấu ăn', 'Việc nhà (Housework)', '👩‍🍳', '"I help my mum with the cooking" — Phụ mẹ nhặt rau, chuẩn bị bữa ăn.', ['clean the floor', 'watch TV', 'read a book']],
      ['water the plants', 'tưới cây cảnh', 'Việc nhà (Housework)', '🪴', '"My grandfather waters the plants in the morning" — Tưới cây.', ['wash the dishes', 'clean the table', 'feed the dog']],
      ['set the table', 'dọn bàn ăn', 'Việc nhà (Housework)', '🥄', '"I set the table before dinner" — Xếp bát đũa lên bàn trước giờ ăn.', ['wash the clothes', 'clean the room', 'go to bed']],
      ['read a book', 'đọc sách', 'Hoạt động giải trí', '📖', '"When do you read books? - In the evening." — Đọc sách.', ['watch TV', 'listen to music', 'play chess']],
      ['free time', 'thời gian rảnh rỗi', 'Hoạt động giải trí', '🎈', '"What do you do in your free time?" — Thời gian rảnh sau giờ học.', ['school time', 'bedtime', 'lunchtime']]
    ]
  },

  // ==========================================================================
  // UNIT 15: MY FAMILY'S WEEKENDS
  // ==========================================================================
  {
    id: 'eng_g4_u15',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 15: My family’s weekends',
    description: 'Nơi các thành viên gia đình đi vào cuối tuần (Where does he/she go on Saturdays?) và hoạt động chia động từ ngôi thứ 3 số ít (-s/-es).',
    items: [
      ['sports centre', 'trung tâm thể thao', 'Địa điểm cuối tuần (Places)', '🏟️', '"My father goes to the sports centre on Saturdays" — Trung tâm thể dục thể thao.', ['shopping centre', 'swimming pool', 'cinema']],
      ['shopping centre', 'trung tâm thương mại (mua sắm)', 'Địa điểm cuối tuần (Places)', '🛍️', '"My mother goes to the shopping centre on Sundays" — Trung tâm mua sắm.', ['sports centre', 'bookshop', 'library']],
      ['swimming pool', 'hồ bơi (bể bơi)', 'Địa điểm cuối tuần (Places)', '🏊‍♂️', '"My brother goes to the swimming pool at the weekend" — Bể bơi.', ['sports centre', 'cinema', 'gym']],
      ['cinema', 'rạp chiếu phim', 'Địa điểm cuối tuần (Places)', '🍿', '"We go to the cinema to watch films" — Rạp chiếu phim.', ['theatre', 'museum', 'supermarket']],
      ['gym', 'phòng tập thể hình / thể dục', 'Địa điểm cuối tuần (Places)', '🏋️', '"My sister goes to the gym on Saturdays" — Phòng tập thể dục.', ['library', 'bakery', 'pharmacy']],
      ['park', 'công viên cây xanh', 'Địa điểm cuối tuần (Places)', '🌳', '"My grandparents go to the park in the morning" — Công viên.', ['cinema', 'shopping centre', 'factory']],
      ['do yoga', 'tập môn yoga', 'Hoạt động gia đình (Activities)', '🧘‍♀️', '"What does your mother do on Sundays? - She does yoga." (He/She + does yoga).', ['play tennis', 'cook meals', 'watch films']],
      ['play tennis', 'chơi quần vợt (ten-nít)', 'Hoạt động gia đình (Activities)', '🎾', '"My father plays tennis at the sports centre" (He/She + plays).', ['do yoga', 'swim', 'go shopping']],
      ['watch films', 'xem phim (ở rạp hoặc ở nhà)', 'Hoạt động gia đình (Activities)', '🎬', '"My family watches films at the cinema on Sunday evening" (watches thêm -es).', ['cook meals', 'buy food', 'do yoga']],
      ['cook meals', 'nấu các bữa ăn ngon', 'Hoạt động gia đình (Activities)', '🍲', '"My parents cook meals together at the weekend" — Nấu ăn.', ['watch films', 'play tennis', 'wash cars']],
      ['buy food', 'mua thực phẩm / đồ ăn', 'Hoạt động gia đình (Activities)', '🛒', '"She buys food at the shopping centre" — Mua thức ăn cho gia đình.', ['sell books', 'cook dinner', 'drink juice']],
      ['goes / does / plays', 'động từ chia ngôi He / She / It ở Hiện tại đơn', 'Hoạt động gia đình (Activities)', '✨', 'Chủ ngữ số ít (He / She / My father / My sister) thì động từ thêm -s hoặc -es (go -> goes, do -> does)!', ['go / do / play', 'going / doing', 'went / did']]
    ]
  },

  // ==========================================================================
  // UNIT 16: WEATHER
  // ==========================================================================
  {
    id: 'eng_g4_u16',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 16: Weather',
    description: 'Thời tiết hôm qua và hôm nay (What was the weather like yesterday? / What’s the weather like today?) và lời rủ đi chơi (Do you want to go to the...?).',
    items: [
      ['sunny', 'trời nắng đẹp', 'Thời tiết (Weather)', '☀️', '"It’s sunny today. Let’s go to the water park!" — Trời có nắng (sun -> sunny).', ['rainy', 'windy', 'cloudy']],
      ['rainy', 'trời mưa', 'Thời tiết (Weather)', '🌧️', '"It was rainy yesterday, so we stayed at home" — Trời mưa (rain -> rainy).', ['sunny', 'windy', 'warm']],
      ['windy', 'trời nhiều gió', 'Thời tiết (Weather)', '🌬️', '"It’s windy today. We can fly a kite!" — Trời có gió (wind -> windy).', ['rainy', 'foggy', 'snowy']],
      ['cloudy', 'trời nhiều mây', 'Thời tiết (Weather)', '☁️', '"It was cloudy and cool this morning" — Trời nhiều mây (cloud -> cloudy).', ['sunny', 'stormy', 'hot']],
      ['warm', 'ấm áp', 'Thời tiết (Weather)', '🌤️', '"The weather is warm in spring" — Thời tiết ấm áp dễ chịu.', ['cool', 'cold', 'freezing']],
      ['cool', 'mát mẻ', 'Thời tiết (Weather)', '🍃', '"It’s cool and windy in autumn" — Thời tiết mát mẻ.', ['hot', 'warm', 'boiling']],
      ['bakery', 'tiệm bánh mì / bánh ngọt', 'Địa điểm đi chơi & Mua sắm', '🥐', '"Do you want to go to the bakery? - Great! Let’s go." — Cửa hàng bán bánh.', ['bookshop', 'pharmacy', 'water park']],
      ['bookshop', 'hiệu sách (nhà sách)', 'Địa điểm đi chơi & Mua sắm', '📚', '"Do you want to go to the bookshop to buy comics?" — Hiệu sách.', ['bakery', 'pharmacy', 'supermarket']],
      ['pharmacy', 'hiệu thuốc tây (nhà thuốc)', 'Địa điểm đi chơi & Mua sắm', '💊', '"My mother goes to the pharmacy to buy medicine" — Hiệu thuốc.', ['bakery', 'cinema', 'toy shop']],
      ['supermarket', 'siêu thị', 'Địa điểm đi chơi & Mua sắm', '🛒', '"Do you want to go to the supermarket with me?" — Siêu thị mua đồ.', ['water park', 'library', 'playground']],
      ['water park', 'công viên nước', 'Địa điểm đi chơi & Mua sắm', '🌊', '"It’s hot and sunny. Let’s go to the water park!" — Công viên nước.', ['bookshop', 'bakery', 'pharmacy']],
      ['Great! Let’s go. / Sorry, I can’t.', 'Đồng ý đi cùng / Từ chối lịch sự khi bạn rủ', 'Địa điểm đi chơi & Mua sắm', '🙌', 'Khi bạn hỏi "Do you want to go to...?", nếu đi được đáp "Great! Let’s go.", nếu bận đáp "Sorry, I can’t."', ['Yes, I am.', 'No, it isn’t.', 'It is sunny.']]
    ]
  },

  // ==========================================================================
  // UNIT 17: IN THE CITY
  // ==========================================================================
  {
    id: 'eng_g4_u17',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 17: In the city',
    description: 'Biển báo giao thông (What does it say? - It says...) và cách chỉ đường trong thành phố (How can I get to the...?).',
    items: [
      ['stop', 'dừng lại (biển báo Stop màu đỏ)', 'Biển báo & Chỉ đường', '🛑', '"What does the sign say? - It says ‘stop’." — Biển báo yêu cầu dừng lại.', ['go straight', 'turn left', 'turn right']],
      ['go straight', 'đi thẳng về phía trước', 'Biển báo & Chỉ đường', '⬆️', '"Go straight ahead" — Đi thẳng theo con đường.', ['turn left', 'turn right', 'turn round']],
      ['turn left', 'rẽ trái', 'Biển báo & Chỉ đường', '⬅️', '"It says ‘turn left’" (hoặc "don’t turn left" = cấm rẽ trái).', ['turn right', 'go straight', 'turn round']],
      ['turn right', 'rẽ phải', 'Biển báo & Chỉ đường', '➡️', '"Go straight and turn right" — Đi thẳng rồi rẽ phải.', ['turn left', 'turn round', 'stop']],
      ['turn round', 'quay đầu lại', 'Biển báo & Chỉ đường', '🔄', '"The road sign says ‘turn round’" — Quay đầu xe lại.', ['go straight', 'turn left', 'cross the road']],
      ['don’t enter', 'cấm đi vào', 'Biển báo & Chỉ đường', '⛔', '"Look at that sign! It says ‘don’t enter’." — Biển cấm vào.', ['go straight', 'please enter', 'turn right']],
      ['road sign', 'biển báo giao thông đường bộ', 'Giao thông đô thị (Traffic)', '🪧', '"We must obey the road signs in the city" — Biển chỉ dẫn giao thông.', ['traffic lights', 'zebra crossing', 'pavement']],
      ['traffic lights', 'đèn tín hiệu giao thông (đỏ, vàng, xanh)', 'Giao thông đô thị (Traffic)', '🚦', '"Stop at the red traffic lights!" — Đèn xanh đèn đỏ ở ngã tư.', ['road sign', 'street lamp', 'bus stop']],
      ['get to', 'đi đến được (How can I get to...?)', 'Giao thông đô thị (Traffic)', '🗺️', '"How can I get to the bookshop?" — Hỏi đường đi đến một địa điểm.', ['look for', 'wait for', 'come from']],
      ['on the left', 'ở phía bên tay trái', 'Giao thông đô thị (Traffic)', '👈', '"The cinema is on the left" — Nằm ở bên trái đường.', ['on the right', 'in the middle', 'at the top']],
      ['on the right', 'ở phía bên tay phải', 'Giao thông đô thị (Traffic)', '👉', '"Turn left. The bakery is on the right." — Nằm ở bên phải đường.', ['on the left', 'behind you', 'under the bridge']],
      ['by bus / on foot', 'đi bằng xe buýt / đi bộ', 'Giao thông đô thị (Traffic)', '🚌', '"You can get there by bus or on foot" — Phương tiện di chuyển.', ['in a car', 'with a bike', 'for a walk']]
    ]
  },

  // ==========================================================================
  // UNIT 18: AT THE SHOPPING CENTRE
  // ==========================================================================
  {
    id: 'eng_g4_u18',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 18: At the shopping centre',
    description: 'Giới từ chỉ vị trí cửa hàng (Where’s the bookshop? - It’s near/opposite/behind/between...) và hỏi giá tiền (How much is the...?).',
    items: [
      ['near', 'ở gần', 'Giới từ vị trí (Prepositions)', '📍', '"The bookshop is near the bakery" — Ở gần nhau.', ['far from', 'inside', 'under']],
      ['opposite', 'ở đối diện (nhìn sang bên kia lối đi)', 'Giới từ vị trí (Prepositions)', '↔️', '"The toy shop is opposite the gift shop" — Nằm đối diện mặt nhau.', ['behind', 'between', 'under']],
      ['behind', 'ở phía sau lưng', 'Giới từ vị trí (Prepositions)', '🔙', '"The sports shop is behind the cinema" — Ở đằng sau.', ['in front of', 'opposite', 'between']],
      ['between', 'ở giữa hai cửa hàng (between A and B)', 'Giới từ vị trí (Prepositions)', '🥪', '"The bakery is between the bookshop and the pharmacy" — Luôn đi với AND: between A and B!', ['opposite', 'behind', 'near']],
      ['gift shop', 'cửa hàng quà lưu niệm', 'Các cửa hàng (Shops)', '🎁', '"I’m at the gift shop to buy a birthday present" — Tiệm quà tặng.', ['toy shop', 'shoe shop', 'pet shop']],
      ['toy shop', 'cửa hàng đồ chơi trẻ em', 'Các cửa hàng (Shops)', '🧸', '"Where’s the toy shop? - It’s opposite the bookshop." — Tiệm đồ chơi.', ['gift shop', 'clothes shop', 'bakery']],
      ['clothes shop', 'cửa hàng quần áo thời trang', 'Các cửa hàng (Shops)', '👗', '"My mother buys a skirt at the clothes shop" — Cửa hàng quần áo.', ['shoe shop', 'bookshop', 'supermarket']],
      ['shoe shop', 'cửa hàng giày dép', 'Các cửa hàng (Shops)', '👟', '"The shoe shop is between the gift shop and the clothes shop."', ['toy shop', 'clothes shop', 'bakery']],
      ['T-shirt', 'áo phông (áo thun ngắn tay)', 'Mặt hàng & Giá tiền (Prices)', '👕', '"How much is the T-shirt? - It’s sixty thousand dong."', ['skirt', 'jacket', 'trousers']],
      ['skirt', 'chân váy', 'Mặt hàng & Giá tiền (Prices)', '👗', '"How much is the blue skirt? - It’s eighty thousand dong." — Chân váy.', ['T-shirt', 'hat', 'shoes']],
      ['thousand dong', 'nghìn đồng (đơn vị tiền Việt Nam)', 'Mặt hàng & Giá tiền (Prices)', '💵', '"It’s fifty thousand dong (50.000đ)" — Đơn vị tiền tệ nghìn đồng.', ['hundred dollars', 'million pounds', 'twenty cents']],
      ['How much is...?', 'Giá bao nhiêu tiền? (hỏi giá 1 món đồ)', 'Mặt hàng & Giá tiền (Prices)', '🏷️', '"How much is the pen? - It’s twenty thousand dong." — Mẫu câu hỏi giá tiền.', ['How many are...?', 'How old is...?', 'Where is...?']]
    ]
  },

  // ==========================================================================
  // UNIT 19: THE ANIMAL WORLD
  // ==========================================================================
  {
    id: 'eng_g4_u19',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 19: The animal world',
    description: 'Thế giới động vật hoang dã ở sở thú (What are these animals?) và lý do yêu thích kèm trạng từ chỉ cách thức (Why do you like...? - Because they...).',
    items: [
      ['giraffe', 'hươu cao cổ', 'Động vật hoang dã (Animals)', '🦒', '"Giraffes have long necks and long legs" — Loài thú cao nhất trên cạn.', ['hippo', 'zebra', 'elephant']],
      ['hippo', 'hà mã', 'Động vật hoang dã (Animals)', '🦛', '"Hippos have big mouths and short legs" — Hà mã sống dưới nước và trên cạn.', ['giraffe', 'rhino', 'crocodile']],
      ['lion', 'sư tử', 'Động vật hoang dã (Animals)', '🦁', '"The lion is the king of the jungle" — Chúa sơn lâm có bờm lớn.', ['tiger', 'leopard', 'cheetah']],
      ['crocodile', 'cá sấu', 'Động vật hoang dã (Animals)', '🐊', '"Crocodiles have long tails and sharp teeth" — Cá sấu.', ['hippo', 'snake', 'turtle']],
      ['peacock', 'chim công (khổng tước)', 'Động vật hoang dã (Animals)', '🦚', '"Peacocks have beautiful colourful feathers" — Chim công xòe đuôi rực rỡ.', ['parrot', 'ostrich', 'penguin']],
      ['gibbon', 'con vượn (chuyền cành rất giỏi)', 'Động vật hoang dã (Animals)', '🐒', '"Gibbons can swing through the trees quickly" — Loài vượn tay dài.', ['lion', 'giraffe', 'hippo']],
      ['dance beautifully', 'múa đẹp mắt (chim công)', 'Hành động & Đặc điểm', '💃', '"Why do you like peacocks? - Because they dance beautifully." (Trạng từ beautifully bổ nghĩa cho động từ dance!).', ['roar loudly', 'run quickly', 'sing merrily']],
      ['run quickly', 'chạy rất nhanh (hươu cao cổ, báo)', 'Hành động & Đặc điểm', '💨', '"I like giraffes because they run quickly" — Chạy nhanh (quick -> quickly).', ['walk slowly', 'dance beautifully', 'swim deeply']],
      ['roar loudly', 'gầm vang dội, gầm rất to (sư tử)', 'Hành động & Đặc điểm', '🔊', '"Lions roar loudly" — Gầm vang (loud -> loudly).', ['sing merrily', 'whisper quietly', 'dance beautifully']],
      ['sing merrily', 'hót líu lo vui vẻ (chim chóc)', 'Hành động & Đặc điểm', '🎵', '"I like birds because they sing merrily" — Hót vui tươi (merry -> merrily).', ['roar loudly', 'run quickly', 'jump high']],
      ['long neck', 'cái cổ dài (của hươu cao cổ)', 'Hành động & Đặc điểm', '📏', '"A giraffe has a very long neck to eat leaves on tall trees."', ['short tail', 'big mouth', 'small ears']],
      ['big mouth', 'cái miệng rộng lớn (của hà mã, cá sấu)', 'Hành động & Đặc điểm', '👄', '"Hippos and crocodiles have big mouths."', ['long neck', 'colourful wings', 'little feet']]
    ]
  },

  // ==========================================================================
  // UNIT 20: AT SUMMER CAMP
  // ==========================================================================
  {
    id: 'eng_g4_u20',
    subject: 'english',
    gradeNum: 4,
    unitName: 'Unit 20: At summer camp',
    description: 'Các hoạt động sôi nổi tại trại hè và thì Hiện tại tiếp diễn (What’s he/she doing? / What are they doing?).',
    items: [
      ['put up a tent', 'dựng lều trại', 'Hoạt động Trại hè (Camp)', '⛺', '"They are putting up a tent at the campsite" (put -> putting gấp đôi chữ t!).', ['build a campfire', 'take a photo', 'tell a story']],
      ['build a campfire', 'đốt lửa trại / dựng đống lửa trại', 'Hoạt động Trại hè (Camp)', '🔥', '"The teacher is building a campfire" — Dựng lửa trại buổi tối.', ['put up a tent', 'play card games', 'water the plants']],
      ['tell a story', 'kể một câu chuyện', 'Hoạt động Trại hè (Camp)', '📖', '"She is telling a funny story by the campfire" — Kể chuyện.', ['sing a song', 'take a photo', 'draw a picture']],
      ['take a photo', 'chụp ảnh kỷ niệm', 'Hoạt động Trại hè (Camp)', '📷', '"He is taking a photo of his friends" (take bỏ e -> taking!).', ['paint a picture', 'watch a film', 'write a letter']],
      ['play card games', 'chơi trò chơi thẻ bài', 'Trò chơi & Giao lưu', '🃏', '"They are playing card games inside the tent" — Chơi bài trí tuệ.', ['play tug of war', 'play football', 'play the guitar']],
      ['play tug of war', 'chơi kéo co tập thể', 'Trò chơi & Giao lưu', '🪢', '"Look! The students are playing tug of war." — Thi kéo co.', ['play card games', 'play chess', 'play piano']],
      ['dance around the campfire', 'nhảy múa quanh lửa trại', 'Trò chơi & Giao lưu', '🕺', '"We are dancing around the campfire happily" (dance bỏ e -> dancing!).', ['sleep in the tent', 'swim in the lake', 'cook in the kitchen']],
      ['sing songs', 'hát vang các bài hát trại hè', 'Trò chơi & Giao lưu', '🎶', '"The children are singing songs together" — Cùng ca hát.', ['read books', 'do homework', 'wash dishes']],
      ['play the guitar', 'đánh đàn ghi-ta đệm hát', 'Trò chơi & Giao lưu', '🎸', '"Nam is playing the guitar by the fire" — Đánh đàn ghi-ta.', ['play football', 'play tug of war', 'take a photo']],
      ['send an email', 'gửi thư điện tử về cho gia đình', 'Trò chơi & Giao lưu', '📧', '"She is sending an email to her parents" — Gửi email.', ['put up a tent', 'build a campfire', 'climb a mountain']],
      ['What is he/she doing?', 'Bạn ấy đang làm gì vậy? (He/She is + V-ing)', 'Ngữ pháp Hiện tại tiếp diễn', '❓', 'Hỏi hoạt động của 1 người đang diễn ra ngay lúc nói: "He’s taking a photo."', ['What does he do?', 'Where was she?', 'When do you go?']],
      ['What are they doing?', 'Họ đang làm gì vậy? (They are + V-ing)', 'Ngữ pháp Hiện tại tiếp diễn', '👥', 'Hỏi hoạt động của nhóm nhiều người đang diễn ra: "They’re putting up a tent."', ['What are those?', 'Where do they live?', 'Who are they?']]
    ]
  }
];

/**
 * TRỌN BỘ 6 CHỦ ĐỀ KHOA HỌC 4 - KẾT NỐI TRI THỨC VỚI CUỘC SỐNG
 * Mỗi Unit gồm đúng 10 mục kiến thức khoa học & thí nghiệm trọng tâm.
 */
export const GRADE_4_SCIENCE_UNITS: UnitSeed[] = [
  {
    id: 'chem_g4_u1',
    subject: 'chemistry',
    gradeNum: 4,
    unitName: 'Unit 1: Nước, Sự chuyển thể & Vòng tuần hoàn của Nước',
    description: 'Tính chất của nước, 3 thể của nước, 4 quá trình chuyển thể (Nóng chảy, Đông đặc, Bay hơi, Ngưng tụ) và bảo vệ nguồn nước (Khoa học 4).',
    items: [
      ['Tính chất của Nước tinh khiết', 'Chất lỏng trong suốt, không màu, không mùi, không vị, không có hình dạng nhất định', 'Tính chất của Nước', '💧 Tinh khiết', 'Nước chảy từ cao xuống thấp, lan ra mọi phía, thấm qua một số vật và hòa tan được muối, đường.', ['Có màu xanh nhạt và vị ngọt', 'Có hình dạng khối vuông cố định', 'Không hòa tan được chất nào']],
      ['Sự nóng chảy (Thể rắn → Thể lỏng)', 'Quá trình nước đá (rắn) tan thành nước (lỏng) khi gặp nhiệt độ từ 0°C trở lên', 'Sự chuyển thể', '🧊→💧 Nóng chảy', 'Ví dụ: Lấy viên đá từ tủ lạnh ra ngoài cốc, đá thu nhiệt và nóng chảy thành nước lỏng.', ['Thể lỏng → Thể rắn', 'Thể lỏng → Thể khí', 'Thể khí → Thể lỏng']],
      ['Sự đông đặc (Thể lỏng → Thể rắn)', 'Quá trình nước lỏng chuyển thành nước đá rắn khi hạ nhiệt độ xuống 0°C', 'Sự chuyển thể', '💧→🧊 Đông đặc', 'Ngược lại với sự nóng chảy là sự đông đặc (tỏa nhiệt trong ngăn đá tủ lạnh).', ['Thể rắn → Thể lỏng', 'Thể lỏng → Thể khí', 'Thể khí → Thể lỏng']],
      ['Sự bay hơi (Thể lỏng → Thể khí)', 'Quá trình nước lỏng trên mặt ao hồ, quần áo ướt biến thành hơi nước bay vào không khí', 'Sự chuyển thể', '💧→☁️ Bay hơi', 'Khi trời nắng to và có gió, sự bay hơi diễn ra nhanh hơn làm quần áo mau khô!', ['Thể khí → Thể lỏng', 'Thể rắn → Thể lỏng', 'Thể lỏng → Thể rắn']],
      ['Sự ngưng tụ (Thể khí → Thể lỏng)', 'Quá trình hơi nước (khí) gặp lạnh đọng lại thành các hạt nước nhỏ ở thể lỏng', 'Sự chuyển thể', '☁️→💧 Ngưng tụ', 'Ví dụ: Hơi nước gặp nắp vung lạnh hoặc thành ngoài cốc nước đá đọng thành giọt nước; hơi nước lên cao ngưng tụ thành Mây.', ['Thể lỏng → Thể khí', 'Thể rắn → Thể lỏng', 'Thể lỏng → Thể rắn']],
      ['Sự hình thành Mây và Mưa (Vòng tuần hoàn nước)', 'Nước sông biển Bay hơi → Lên cao gặp lạnh Ngưng tụ thành Mây → Hạt nước lớn rơi xuống thành Mưa', 'Vòng tuần hoàn Nước', '🌧️ Tuần hoàn', 'Vòng tuần hoàn của nước trong tự nhiên diễn ra liên tục nhờ năng lượng Mặt Trời.', ['Mây tự sinh ra từ bụi đất', 'Nước mưa rơi xuống rồi biến mất vĩnh viễn', 'Nước biển đóng băng thành mây']],
      ['Tính thấm nước của vật liệu', 'Vải bông, giấy, đất xốp THẤM NƯỚC; Nhựa, thủy tinh, kim loại, cao su KHÔNG thấm nước', 'Tính chất của Nước', '☂️ Chống thấm', 'Người ta dùng ni-lông, vải tráng nhựa hoặc cao su để may áo mưa, ủng đi mưa vì chúng không thấm nước!', ['Áo mưa làm bằng giấy thấm nước', 'Thủy tinh thấm nước rất mạnh', 'Vải bông không thấm giọt nước nào']],
      ['Vai trò của Nước đối với cơ thể', 'Chiếm khoảng 60%–70% khối lượng cơ thể người; giúp hòa tan và vận chuyển chất dinh dưỡng, điều hòa thân nhiệt', 'Bảo vệ Nguồn nước', '🚰 70% Cơ thể', 'Mỗi ngày học sinh cần uống đủ từ 1,5 đến 2 lít nước sạch đun sôi hoặc lọc đạt chuẩn.', ['Cơ thể người không chứa nước', 'Chỉ cần uống nước khi bị sốt', 'Nước không tham gia tiêu hóa']],
      ['Dấu hiệu Nước bị ô nhiễm', 'Có màu lạ (vàng, đen), có mùi hôi thối, chứa rác thải, hóa chất, dầu mỡ hoặc vi sinh vật gây bệnh', 'Bảo vệ Nguồn nước', '⚠️ Ô nhiễm', 'Sử dụng nước ô nhiễm gây các bệnh đường ruột (tả, lị, thương hàn), bệnh ngoài da và đau mắt.', ['Trong suốt, không màu, không mùi', 'Đã được đun sôi để nguội', 'Lọc qua máy lọc nước RO']],
      ['Biện pháp tiết kiệm & Bảo vệ nguồn nước sạch', 'Khóa vòi nước ngay sau khi dùng, không xả rác/hóa chất xuống ao hồ, tái sử dụng nước vo gạo để tưới cây', 'Bảo vệ Nguồn nước', '🌱 Tiết kiệm nước', 'Nước ngọt sạch trên Trái Đất là tài nguyên hữu hạn nên mọi người đều phải tiết kiệm và bảo vệ.', ['Mở vòi nước chảy tràn suốt ngày', 'Đổ dầu ăn thừa và pin cũ xuống cống', 'Vứt túi ni-lông xuống dòng sông']]
    ]
  },

  {
    id: 'chem_g4_u2',
    subject: 'chemistry',
    gradeNum: 4,
    unitName: 'Unit 2: Không khí, Sự tạo thành Gió & Bảo vệ môi trường Không khí',
    description: 'Thành phần, tính chất của không khí, nguyên nhân sinh ra gió, cấp độ gió và bảo vệ bầu không khí trong lành (Khoa học 4).',
    items: [
      ['Tính chất vật lý của Không khí', 'Trong suốt, không màu, không mùi, không vị, không có hình dạng nhất định, có thể bị nén lại hoặc giãn ra', 'Tính chất Không khí', '🌬️ Nén & Giãn', 'Ứng dụng tính chịu nén và đàn hồi của không khí để bơm căng bóng đá, lốp xe đạp, phao bơi.', ['Có hình khối vuông cố định', 'Không thể nén lại được', 'Có màu trắng đục như sữa']],
      ['Thành phần chính của Không khí', 'Gồm khí Nitơ (Nitrogen ~78%), khí Ô-xi (Oxygen ~21%), khí Các-bô-níc (CO₂), hơi nước và bụi, vi khuẩn (~1%)', 'Thành phần Không khí', '🫧 N₂ & O₂', 'Khí Oxygen là thành phần quan trọng nhất duy trì sự hô hấp của sinh vật và sự cháy.', ['Chỉ có 100% là khí Oxygen', 'Không có hơi nước trong không khí', 'Khí CO₂ chiếm 80% không khí']],
      ['Không khí có ở đâu?', 'Bao quanh Trái Đất (khí quyển) và có mặt ở khắp mọi nơi: trong chai rỗng, trong khe đất, trong nước', 'Tính chất Không khí', '🌍 Khắp mọi nơi', 'Khi nhúng chìm chai rỗng mở nắp xuống nước thấy sủi bọt khí -> Chứng tỏ trong chai rỗng chứa đầy không khí!', ['Chai rỗng hoàn toàn không có gì', 'Trong nước không có không khí hòa tan', 'Trong đất không có không khí']],
      ['Vai trò của Khí Oxygen (O₂) đối với sự cháy', 'Duy trì sự cháy: càng có nhiều không khí (oxygen) thì ngọn lửa cháy càng mạnh và lâu hơn', 'Không khí & Sự cháy', '🕯️ Duy trì cháy', 'Khi úp cốc thủy tinh kín lên ngọn nến đang cháy, nến cháy yếu dần rồi tắt hẳn vì đã dùng hết khí Oxygen trong cốc.', ['Làm tắt ngọn lửa ngay lập tức', 'Sự cháy không cần không khí', 'Cốc càng nhỏ nến cháy càng lâu']],
      ['Vai trò của Khí Các-bô-níc (Carbon dioxide - CO₂)', 'Cần thiết cho quá trình QUANG HỢP của cây xanh để tạo ra chất dinh dưỡng và nhả khí Oxygen', 'Thành phần Không khí', '🌿 Quang hợp', 'Ngoài ra bình chữa cháy khí CO₂ còn dùng để dập tắt đám cháy vì CO₂ nặng hơn không khí và không duy trì sự cháy.', ['Duy trì sự cháy mạnh hơn Oxygen', 'Cây xanh không cần khí CO₂', 'Con người hít khí CO₂ để sống']],
      ['Nguyên nhân hình thành Gió trong tự nhiên', 'Không khí chuyển động từ nơi LẠNH (khí áp cao) đến nơi NÓNG (khí áp thấp) tạo thành Gió', 'Sự tạo thành Gió', '🍃 Khí chuyển động', 'Sự chênh lệch nhiệt độ giữa các vùng do Mặt Trời chiếu sáng làm không khí nóng bốc lên cao, không khí lạnh tràn tới thay thế sinh ra gió!', ['Gió do cây cối tự quạt lá tạo ra', 'Không khí chuyển động từ nơi nóng sang nơi lạnh', 'Khi nhiệt độ bằng nhau sẽ có bão lớn']],
      ['Ứng dụng năng lượng Gió trong đời sống', 'Làm quay tua-bin điện gió, đẩy thuyền buồm, thả diều, rê thóc và làm mát nhà cửa', 'Sự tạo thành Gió', ' windmill Điện gió', 'Năng lượng gió là nguồn năng lượng sạch, tái tạo, không gây khói bụi ô nhiễm môi trường.', ['Đốt gió để nấu chín thức ăn', 'Gió làm ô nhiễm nguồn nước', 'Tua-bin gió thải ra nhiều khói đen']],
      ['Các cấp độ Gió & Phòng chống Bão', 'Từ gió nhẹ (cấp 2), gió khá mạnh (cấp 5), gió to (cấp 7) đến bão và siêu bão (cấp 9–12+)', 'Sự tạo thành Gió', '🌀 Phòng bão', 'Khi có bão cần chằng chống nhà cửa, cắt tỉa cành cây lớn, tàu thuyền vào nơi trú ẩn an toàn và không ra ngoài khi bão đổ bộ.', ['Đi tắm biển và thả diều khi có bão', 'Trú mưa dưới gốc cây cổ thụ khi giông sét', 'Mở toang toàn bộ cửa kính khi bão lớn']],
      ['Nguyên nhân gây Ô nhiễm Không khí', 'Khói bụi từ nhà máy, phương tiện giao thông, đốt rơm rạ/rác thải, cháy rừng và khí độc từ bãi rác', 'Bảo vệ Không khí', '🏭 Khói bụi', 'Không khí ô nhiễm chứa nhiều bụi mịn và khí độc gây bệnh viêm đường hô hấp, hen suyễn và đau mắt.', ['Trồng nhiều cây xanh làm ô nhiễm không khí', 'Đi xe đạp thải ra khói bụi độc hại', 'Sử dụng điện mặt trời gây khói đen']],
      ['Biện pháp Bảo vệ bầu Không khí trong lành', 'Trồng nhiều cây xanh, đi bộ/xe đạp hoặc xe buýt điện, thu gom rác đúng nơi, không đốt rơm rạ và пластик', 'Bảo vệ Không khí', '🌳 Trồng cây xanh', 'Cây xanh được ví như "lá phổi xanh" vì hấp thụ khí CO₂, cản bụi và cung cấp khí Oxygen trong lành.', ['Đốt rác nhựa ngay trong sân trường', 'Chặt hết cây xanh để đường rộng hơn', 'Xả khói xe chưa qua xử lý ra phố']]
    ]
  },

  {
    id: 'chem_g4_u3',
    subject: 'chemistry',
    gradeNum: 4,
    unitName: 'Unit 3: Ánh sáng, Âm thanh và Nhiệt trong đời sống',
    description: 'Vật tự phát sáng, đường truyền ánh sáng, bóng tối, sự lan truyền âm thanh và dẫn nhiệt / cách nhiệt (Khoa học 4).',
    items: [
      ['Vật tự phát sáng và Vật được chiếu sáng', 'Tự phát sáng: Mặt Trời, bóng đèn điện đang bật, đom đóm, ngọn lửa | Được chiếu sáng: Mặt Trăng, Trái Đất, bàn ghế, quyển sách', 'Ánh sáng & Bóng tối', '☀️ Tự phát sáng', 'Lưu ý quan trọng: Mặt Trăng KHÔNG phải là vật tự phát sáng, nó sáng được là nhờ phản chiếu ánh sáng từ Mặt Trời!', ['Mặt Trăng là vật tự phát sáng ban đêm', 'Tờ giấy trắng tự phát sáng trong bóng tối', 'Mặt Trời là vật được chiếu sáng']],
      ['Đường truyền của Ánh sáng & Vật cho ánh sáng truyền qua', 'Ánh sáng truyền theo ĐƯỜNG THẲNG; Truyền qua vật trong suốt (kính trong, nước sạch, không khí)', 'Ánh sáng & Bóng tối', '🔦 Truyền thẳng', 'Vật cản sáng (gỗ, tường gạch, bìa cứng) không cho ánh sáng truyền qua nên tạo ra BÓNG TỐI phía sau vật đó.', ['Ánh sáng truyền theo đường cong uốn lượn', 'Tường gạch cho ánh sáng truyền qua hoàn toàn', 'Bóng tối xuất hiện ở phía trước vật cản']],
      ['Điều kiện để Mắt nhìn thấy một vật', 'Mắt ta chỉ nhìn thấy vật khi có ÁNH SÁNH từ vật đó truyền vào mắt', 'Ánh sáng & Bóng tối', '👁️ Bảo vệ mắt', 'Để bảo vệ mắt: không đọc sách nơi ánh sáng quá yếu hoặc dưới nắng gắt, không nhìn trực tiếp vào Mặt Trời/đèn hàn, giữ khoảng cách mắt với sách ~30–35cm.', ['Mắt nhìn thấy mọi vật trong phòng tối kín', 'Đọc sách trong bóng tối giúp mắt tinh hơn', 'Nhìn thẳng vào Mặt Trời lúc trưa nắng']],
      ['Nguồn phát ra Âm thanh (Sự rung động)', 'Mọi âm thanh đều phát ra từ các vật RUNG ĐỘNG (dây đàn rung, mặt trống rung, dây thanh quản ở cổ họng rung)', 'Âm thanh & Tiếng ồn', '🥁 Sự rung động', 'Khi chạm nhẹ tay vào cổ họng lúc đang nói hoặc chạm vào mặt trống vừa gõ, ta cảm nhận rõ sự rung động!', ['Vật đứng yên hoàn toàn vẫn phát ra âm thanh', 'Khi mặt trống ngừng rung tiếng trống vẫn kêu to', 'Dây đàn đứt rời tự phát ra nhạc']],
      ['Môi trường truyền Âm thanh', 'Âm thanh truyền qua được Chất khí (không khí), Chất lỏng (nước) và Chất rắn (tường, mặt bàn, dây thép)', 'Âm thanh & Tiếng ồn', '🔊 Rắn - Lỏng - Khí', 'Âm thanh truyền trong chất rắn và chất lỏng nhanh hơn trong chất khí; càng ra xa nguồn âm thì âm thanh nghe càng nhỏ.', ['Âm thanh chỉ truyền được trong không khí', 'Cá dưới nước không nghe được tiếng động', 'Áp tai xuống mặt bàn gỗ không nghe thấy tiếng gõ']],
      ['Tác hại của Tiếng ồn & Cách chống ô nhiễm tiếng ồn', 'Tiếng ồn lớn, kéo dài gây mất ngủ, đau đầu, giảm thính lực; Giảm tiếng ồn bằng trồng cây xanh, lắp cửa kính cách âm, treo biển đi nhẹ nói khẽ', 'Âm thanh & Tiếng ồn', '🔇 Giảm tiếng ồn', 'Ở bệnh viện, thư viện, trường học luôn cần giữ trật tự và hạn chế tiếng còi xe lớn.', ['Nghe tai nghe ở mức âm lượng tối đa suốt ngày', 'Bấm còi xe inh ỏi trước cổng bệnh viện', 'Tiếng ồn lớn giúp tập trung học bài tốt hơn']],
      ['Sự truyền Nhiệt (Từ vật nóng hơn sang vật lạnh hơn)', 'Nhiệt luôn tự truyền từ vật có nhiệt độ CAO HƠN sang vật có nhiệt độ THẤP HƠN cho đến khi hai vật bằng nhiệt độ nhau', 'Nhiệt & Dẫn nhiệt', '🌡️ Nóng → Lạnh', 'Ví dụ: Thả chiếc thìa inox nguội vào bát canh nóng, nhiệt từ nước canh truyền sang làm chiếc thìa nóng lên.', ['Nhiệt truyền từ viên đá lạnh sang cốc nước nóng', 'Hai vật cùng nhiệt độ vẫn truyền nhiệt mạnh', 'Nhiệt độ của vật nóng tăng thêm khi gặp vật lạnh']],
      ['Vật dẫn nhiệt Tốt và Vật dẫn nhiệt Kém (Cách nhiệt)', 'Dẫn nhiệt tốt: Đồng, nhôm, sắt, inox (làm thân nồi, chảo) | Dẫn nhiệt kém: Gỗ, nhựa, cao su, bông, len, không khí (làm quai nồi, phích đá, áo ấm)', 'Nhiệt & Dẫn nhiệt', '🍲 Dẫn & Cách nhiệt', 'Không khí là chất dẫn nhiệt rất kém, nên mặc nhiều lớp áo mỏng hoặc áo bông xốp giữ ấm tốt nhờ lớp không khí ở giữa!', ['Nhựa và gỗ dẫn nhiệt tốt hơn đồng và nhôm', 'Làm quai xoong nồi bằng sắt trần để khỏi bỏng', 'Áo bông tự sinh ra lửa để sưởi ấm']],
      ['Sự nở vì nhiệt của Chất lỏng và Chất khí', 'Nở ra (tăng thể tích) khi NÓNG LÊN và co lại (giảm thể tích) khi LẠNH ĐI', 'Nhiệt & Dẫn nhiệt', '🎈 Nở vì nhiệt', 'Vì vậy khi đun nước không nên đổ nước thật đầy ấm (để tránh nước nóng nở ra trào làm tắt bếp/chập điện) và không bơm lốp xe quá căng dưới trời nắng gắt!', ['Nước lạnh đi thì nở to ra làm tràn ấm', 'Chất khí gặp nóng thì co nhỏ lại', 'Đổ nước thật đầy tới miệng ấm khi đun sôi']],
      ['Nhiệt kế & Nhiệt độ cơ thể người khỏe mạnh', 'Nhiệt độ cơ thể người bình thường khoảng 37°C; Nước đang sôi ở 100°C; Nước đang đông đặc/nóng chảy ở 0°C', 'Nhiệt & Dẫn nhiệt', '🩺 37°C Cơ thể', 'Khi nhiệt độ cơ thể cao từ 38°C trở lên là dấu hiệu cơ thể đang bị sốt.', ['Nhiệt độ cơ thể người bình thường là 100°C', 'Nước đá đang tan có nhiệt độ 50°C', 'Nước sôi ở nhiệt độ 37°C']]
    ]
  },

  {
    id: 'chem_g4_u4',
    subject: 'chemistry',
    gradeNum: 4,
    unitName: 'Unit 4: Thực vật và Động vật cần gì để sống?',
    description: 'Các yếu tố sống của Thực vật, quá trình Quang hợp, Hô hấp ở cây xanh và nhu cầu sống của Động vật (Khoa học 4).',
    items: [
      ['5 yếu tố cần cho sự sống và phát triển của Thực vật', 'Ánh sáng, Không khí (CO₂ và O₂), Nước, Chất khoáng (trong đất) và Nhiệt độ thích hợp', 'Sự sống Thực vật', '🌱 5 Yếu tố sống', 'Thiếu một trong các yếu tố trên (như nhốt cây trong hộp tối hoặc không tưới nước), cây sẽ còi cọc, héo úa rồi chết.', ['Cây xanh chỉ cần nước, không cần không khí', 'Cây phát triển tốt nhất trong phòng tối kín', 'Cây xanh tự lớn mà không cần chất khoáng']],
      ['Quá trình Quang hợp của Thực vật (Chỉ diễn ra khi có Ánh sáng)', 'Lá cây dùng Ánh sáng Mặt Trời tổng hợp Nước + Khí Các-bô-níc (CO₂) → Tạo ra Chất dinh dưỡng (Đường/Tinh bột) + Nhả khí Ô-xi (O₂)', 'Quang hợp & Hô hấp', '☀️ Quang hợp (Lấy CO₂, Nhả O₂)', 'Nhờ quang hợp, cây xanh cung cấp thức ăn và nguồn khí Oxygen quý giá cho toàn bộ sinh vật trên Trái Đất!', ['Quang hợp lấy vào khí O₂ và thải ra khí CO₂', 'Quang hợp diễn ra mạnh nhất vào ban đêm', 'Rễ cây dưới lòng đất là bộ phận quang hợp']],
      ['Quá trình Hô hấp của Thực vật (Diễn ra suốt Ngày và Đêm)', 'Cây lấy vào khí Ô-xi (O₂) để phân giải chất hữu cơ tạo năng lượng sống và thải ra khí Các-bô-níc (CO₂) + Hơi nước', 'Quang hợp & Hô hấp', '🌙 Hô hấp (Lấy O₂, Thải CO₂)', 'Vì ban đêm cây ngừng quang hợp mà chỉ hô hấp (hút O₂, nhả CO₂), nên KHÔNG nên để nhiều chậu cây xanh hoặc hoa trong phòng ngủ đóng kín cửa ban đêm!', ['Ban đêm cây xanh ngừng hô hấp', 'Nên đặt thật nhiều cây lớn trong phòng ngủ kín cửa', 'Hô hấp của cây lấy vào CO₂ và nhả ra O₂']],
      ['Sự thoát hơi nước qua Lá cây', 'Rễ hút nước và muối khoáng từ đất → Thân vận chuyển lên → Lá thoát hơi nước ra ngoài giúp làm mát cây và tạo lực hút nước', 'Sự sống Thực vật', '🍃 Thoát hơi nước', 'Khi mới trồng cây con hoặc đánh cây đi trồng nơi khác, người ta thường tỉa bớt lá để giảm sự thoát hơi nước khi rễ chưa bén đất.', ['Lá cây là bộ phận hút nước từ đất', 'Tỉa bớt lá khi mới trồng để cây nặng hơn', 'Cây hút bao nhiêu nước đều giữ lại hết 100%']],
      ['Nhu cầu sống của Động vật', 'Cần Không khí (khí Oxygen để thở), Nước uống, Thức ăn, Ánh sáng và Nhiệt độ môi trường thích hợp', 'Sự sống Động vật', '🐾 Nhu cầu Động vật', 'Khác với thực vật tự tổng hợp chất hữu cơ nhờ quang hợp, động vật phải lấy thức ăn có sẵn từ thực vật hoặc động vật khác!', ['Động vật tự quang hợp dưới nắng như cây xanh', 'Động vật không cần khí Oxygen để hô hấp', 'Động vật sống được mãi mà không cần nước']],
      ['Phân loại Động vật theo nguồn Thức ăn (3 nhóm chính)', '1. Động vật ăn thực vật (trâu, bò, thỏ, hươu) | 2. Động vật ăn thịt/sâu bọ (hổ, sư tử, ếch, chim sâu) | 3. Động vật ăn tạp (gà, lợn, gấu, khỉ)', 'Sự sống Động vật', '🦌🦁🐻 3 Nhóm thức ăn', 'Mỗi loài động vật có cấu tạo răng, mỏ, móng vuốt thích nghi với loại thức ăn của chúng.', ['Trâu, bò và thỏ là động vật ăn thịt', 'Hổ và sư tử là động vật ăn cỏ', 'Tất cả động vật đều ăn cùng một loại thức ăn']],
      ['Chuỗi thức ăn trong tự nhiên (Mối quan hệ thức ăn)', 'Thường bắt đầu từ Thực vật (Sinh vật sản xuất) → Động vật ăn cỏ → Động vật ăn thịt (Ví dụ: Cỏ → Châu chấu → Ếch → Rắn → Đại bàng)', 'Chuỗi thức ăn', '🔗 Chuỗi thức ăn', 'Trong chuỗi thức ăn, mắt xích phía trước là thức ăn của mắt xích đứng ngay phía sau nó!', ['Chuỗi thức ăn bắt đầu từ động vật ăn thịt lớn nhất', 'Cỏ là thức ăn của rắn và đại bàng', 'Ếch là thức ăn của châu chấu']],
      ['Vai trò của Cây xanh trong Chuỗi thức ăn', 'Là mắt xích ĐẦU TIÊN cung cấp nguồn thức ăn và năng lượng khởi nguồn cho hầu hết các chuỗi thức ăn trên cạn', 'Chuỗi thức ăn', '🌾 Mắt xích gốc', 'Nếu thực vật bị tàn phá, các loài động vật ăn cỏ và động vật ăn thịt cũng sẽ thiếu thức ăn và suy giảm.', ['Động vật ăn thịt không phụ thuộc gì vào thực vật', 'Cây xanh đứng ở cuối mọi chuỗi thức ăn', 'Phá rừng không ảnh hưởng đến động vật']],
      ['Sự cân bằng trong Chuỗi thức ăn (Ví dụ: Lúa → Chuột đồng → Rắn hổ mang)', 'Nếu săn bắt hết Rắn thì Chuột đồng sẽ sinh sôi bùng nổ phá hại hết mùa màng lúa của nông dân!', 'Chuỗi thức ăn', '⚖️ Cân bằng sinh thái', 'Bảo vệ các loài thiên địch (như chim sâu, ếch, rắn không độc, mèo) giúp tiêu diệt sâu bệnh và chuột hại mùa màng tự nhiên.', ['Bắt hết rắn và chim sâu giúp lúa tốt hơn', 'Các loài sinh vật không liên quan gì tới nhau', 'Càng diệt hết động vật hoang dã càng có lợi']],
      ['Chăm sóc Cây trồng và Vật nuôi khoa học', 'Cây trồng: tưới nước, bón phân hợp lý, bắt sâu, làm cỏ, chiếu sáng | Vật nuôi: cho ăn uống sạch, chuồng trại thoáng ấm, tiêm phòng dịch bệnh', 'Sự sống Động vật', '🧑‍🌾 Chăm sóc', 'Bón phân vừa đủ theo từng giai đoạn giúp cây khỏe; bón quá nhiều phân hóa học một lúc sẽ làm cây bị "xót" héo rễ!', ['Bón thật nhiều phân hóa học cùng lúc cho cây mau lớn', 'Nhốt vật nuôi trong chuồng tối ẩm ướt kín gió', 'Tưới nước ngập úng rễ cho mọi loại cây cạn']]
    ]
  },

  {
    id: 'chem_g4_u5',
    subject: 'chemistry',
    gradeNum: 4,
    unitName: 'Unit 5: Nấm, Vi khuẩn & Bảo quản Thực phẩm',
    description: 'Nhận diện các loại Nấm (nấm ăn, nấm men, nấm mốc), Vi khuẩn có ích/có hại và các phương pháp bảo quản thức ăn (Khoa học 4).',
    items: [
      ['Đặc điểm chung của Nấm (Nhóm sinh vật riêng biệt)', 'Nấm KHÔNG phải là thực vật (không có chất diệp lục, không tự quang hợp được); sống nhờ chất hữu cơ có sẵn ở nơi ẩm ướt', 'Thế giới các loài Nấm', '🍄 Nấm ≠ Thực vật', 'Nấm có rất nhiều hình dạng, kích thước khác nhau: từ nấm lớn nhìn rõ bằng mắt đến nấm men, nấm mốc siêu nhỏ.', ['Nấm là một loài cây xanh có lá quang hợp', 'Nấm chỉ sống được ở nơi khô nóng trên 100°C', 'Tất cả các loài nấm đều có màu xanh lục']],
      ['Các bộ phận chính của một cây Nấm lớn (Nấm rơm, nấm hương, nấm đùi gà)', 'Gồm: Mũ nấm (ở trên), Phiến nấm (dưới mũ chứa bào tử), Cuống nấm (thân) và Sợi nấm (dưới giá thể hút chất dinh dưỡng)', 'Thế giới các loài Nấm', '🍄 Mũ - Cuống - Sợi', 'Sợi nấm đóng vai trò hút chất dinh dưỡng từ rơm rạ, mùn cưa mục để nuôi quả thể nấm lớn lên.', ['Gồm rễ cọc, thân gỗ, lá xanh và hoa', 'Mũ nấm dùng để quang hợp dưới nắng', 'Nấm sinh sản bằng hạt giống như hạt đậu']],
      ['Nấm ăn được & Nấm dược liệu có ích', 'Nấm hương, nấm rơm, nấm kim châm, nấm tai mèo (mộc nhĩ), nấm linh chi — Giàu đạm, vitamin và khoáng chất', 'Thế giới các loài Nấm', '🍲 Nấm ăn & Dược liệu', 'Nấm ăn cần được nấu chín kỹ trước khi ăn để đảm bảo tiêu hóa và an toàn.', ['Nấm độc màu sặc sỡ trong rừng', 'Mọi loại nấm mọc hoang đều ăn sống được', 'Nấm mốc xanh trên bánh mì cũ']],
      ['Nấm Độc rừng hoang (Tuyệt đối KHÔNG hái ăn)', 'Thường có màu sắc sặc sỡ (đỏ, cam, đốm trắng) hoặc mùi lạ, chứa độc tố cực mạnh gây ngộ độc chết người dù đã đun sôi!', 'Nấm hại & Nấm mốc', '☠️ Nấm độc', 'Quy tắc an toàn: Tuyệt đối không hái và ăn bất kỳ loại nấm lạ nào mọc hoang trong rừng hay ven đường!', ['Đun sôi nấm độc sẽ làm hết chất độc', 'Nấm càng có màu đỏ đốm đẹp càng bổ dưỡng', 'Nấm có sâu bọ bò vào thì chắc chắn không độc']],
      ['Nấm Men (Có ích trong chế biến thực phẩm)', 'Loại nấm đơn bào siêu nhỏ giúp lên men làm nở bột bánh mì, bánh bao, ủ rượu, bia', 'Thế giới các loài Nấm', '🍞 Nấm men làm bánh', 'Nhờ nấm men sinh ra các bọt khí nhỏ trong khối bột mà bánh mì, bánh bao sau khi nướng/hấp trở nên xốp mềm thơm ngon!', ['Nấm men làm bánh mì bị mốc xanh độc hại', 'Nấm men dùng để muối sắt thép', 'Nấm men nhìn thấy bằng mắt thường to như quả trứng']],
      ['Nấm Mốc (Gây hỏng thức ăn & độc tố Aflatoxin)', 'Mọc thành đám mốc màu xanh, đen, trắng mịn trên bánh mì cũ, lạc (đậu phộng) ẩm, cơm thiu — Tiết ra độc tố có hại cho gan và dạ dày', 'Nấm hại & Nấm mốc', '🦠 Nấm mốc hỏng đồ', 'Khi bánh mì, ngô, lạc đã bị lên nấm mốc, ta phải BỎ ĐI ngay, không được chỉ cắt bỏ phần mốc rồi ăn phần còn lại vì sợi nấm và độc tố đã lan sâu vào bên trong!', ['Cắt bỏ chỗ mốc trên bánh mì rồi ăn phần còn lại vẫn an toàn', 'Rửa lạc mốc qua nước lã là hết hẳn độc tố', 'Nấm mốc làm thức ăn thêm nhiều vitamin']],
      ['Vi khuẩn có ích (Lên men Sữa chua, Dưa muối)', 'Vi khuẩn Lactic giúp chuyển hóa đường trong sữa thành acid lactic làm sữa đông đặc thành Sữa chua thơm mát, tốt cho tiêu hóa (ủ ấm ~40–45°C)', 'Vi khuẩn & Ứng dụng', '🥛 Vi khuẩn Lactic', 'Khi làm sữa chua, ta pha nước ấm khoảng 40–45°C (không dùng nước sôi 100°C vì nước quá nóng sẽ làm chết vi khuẩn lactic có ích!).', ['Pha sữa chua bằng nước đang sôi 100°C để vi khuẩn sống khỏe', 'Mọi vi khuẩn trên thế giới đều có hại', 'Sữa chua đông lại là do bỏ đá lạnh vào']],
      ['Nguyên nhân Thức ăn bị ôi thiu, mốc hỏng', 'Do Nấm mốc và Vi khuẩn xâm nhập, sinh sôi mạnh trong điều kiện nhiệt độ ấm và độ ẩm cao', 'Bảo quản Thực phẩm', '🌡️ Ấm + Ẩm → Ôi thiu', 'Muốn giữ thức ăn lâu hỏng, nguyên tắc chung là ngăn chặn hoặc làm chậm sự phát triển của vi khuẩn và nấm mốc (bằng cách làm lạnh, làm khô, ướp muối/đường hoặc hút chân không).', ['Để thức ăn chín ngoài trời nắng ẩm giúp tươi lâu', 'Vi khuẩn sinh sôi mạnh nhất ở ngăn đá -18°C', 'Nấm mốc phát triển nhanh khi thực phẩm thật khô']],
      ['Các phương pháp Bảo quản Thực phẩm truyền thống & hiện đại', '1. Làm lạnh/Đông đá (tủ lạnh) | 2. Làm khô (phơi/sấy cá khô, măng khô, миến) | 3. Ướp mặn/Rim đường (cá muối, mứt) | 4. Đóng hộp/Hút chân không', 'Bảo quản Thực phẩm', '❄️ Làm lạnh & Sấy khô', 'Làm khô làm mất nước khiến vi khuẩn/nấm mốc không sống được; làm lạnh trong tủ lạnh làm chúng ngừng hoặc chậm sinh sản.', ['Bảo quản rau tươi bằng cách phơi khô giòn', 'Để thịt cá sống ở ngăn mát 1 tháng không hỏng', 'Tủ lạnh tiêu diệt chết 100% mọi vi khuẩn']],
      ['Phòng tránh bệnh do Nấm và Vi khuẩn gây ra ở người', 'Thực hiện "Ăn chín, uống sôi", rửa tay bằng xà phòng trước khi ăn và sau khi đi vệ sinh, giữ quần áo/giày tất khô thoáng tránh nấm da', 'Vi khuẩn & Ứng dụng', '🧼 Ăn chín uống sôi', 'Quần áo ẩm ướt mặc lên người dễ gây bệnh nấm da (hắc lào, lang ben, nấm kẽ chân) gây ngứa ngáy.', ['Mặc quần áo và đi tất còn ướt để mát da', 'Ăn thức ăn đã có mùi chua thiu nhẹ', 'Chỉ rửa tay bằng nước lã không cần xà phòng']]
    ]
  },

  {
    id: 'chem_g4_u6',
    subject: 'chemistry',
    gradeNum: 4,
    unitName: 'Unit 6: Con người và Sức khỏe — 4 Nhóm chất Dinh dưỡng & An toàn phòng tránh Đuối nước',
    description: '4 nhóm chất dinh dưỡng (Bột đường, Đạm, Béo, Vitamin & Chất khoáng), Tháp dinh dưỡng, bệnh thừa/thiếu chất và phòng tránh đuối nước (Khoa học 4).',
    items: [
      ['Nhóm chất Bột đường (Carbohydrate)', 'Có nhiều trong Gạo (cơm), ngô, khoai, sắn, bánh mì, bún, phở — Cung cấp NĂNG LƯỢNG chủ yếu cho mọi hoạt động hằng ngày', '4 Nhóm Dinh dưỡng', '🍚 Chất Bột đường', 'Chất bột đường nằm ở tầng lớn của Tháp dinh dưỡng vì cơ thể cần ăn đủ mỗi ngày để có sức học tập, vui chơi.', ['Có nhiều trong thịt bò và cá biển', 'Chỉ dùng để xây dựng xương và răng', 'Ăn càng nhiều đồ ngọt và nước có ga càng khỏe']],
      ['Nhóm chất Đạm (Protein)', 'Có nhiều trong Thịt, cá, trứng, sữa, tôm, cua và các loại đậu (đậu nành/đậu phụ) — Giúp XÂY DỰNG và đổi mới cơ thể (cơ bắp, tế bào lớn lên)', '4 Nhóm Dinh dưỡng', '🥩🥚 Chất Đạm (Protein)', 'Trẻ em đang tuổi lớn rất cần chất đạm cả từ động vật (thịt, cá, trứng, sữa) lẫn thực vật (đậu đỗ) để phát triển chiều cao và cơ thể.', ['Có nhiều trong rau muống và dưa chuột', 'Chỉ cung cấp chất xơ chống táo bón', 'Không cần thiết cho trẻ em đang lớn']],
      ['Nhóm chất Béo (Lipid)', 'Có nhiều trong Mỡ động vật, dầu thực vật, bơ, lạc (đậu phộng), vừng (mè) — Dự trữ năng lượng, giữ ấm và giúp hấp thụ các Vitamin tan trong dầu (A, D, E, K)', '4 Nhóm Dinh dưỡng', '🥑🥜 Chất Béo (Lipid)', 'Nên ưu tiên ăn chất béo có lợi từ cá, dầu thực vật, các loại hạt và hạn chế đồ chiên rán ngập mỡ động vật.', ['Làm cơ thể không hấp thụ được vitamin A, D', 'Cần ăn thật nhiều mỡ động vật ở đỉnh tháp', 'Có nhiều trong nước lọc và muối ăn']],
      ['Nhóm Vitamin, Chất khoáng và Chất xơ', 'Có nhiều trong Rau xanh và Quả chín — Giúp cơ thể khỏe mạnh, tăng sức đề kháng chống bệnh tật; Chất xơ giúp tiêu hóa tốt, chống táo bón', '4 Nhóm Dinh dưỡng', '🥦🍊 Vitamin & Chất xơ', 'Mặc dù không trực tiếp sinh năng lượng như bột đường, nhưng thiếu Vitamin và chất khoáng cơ thể sẽ mắc nhiều bệnh nguy hiểm!', ['Có thể thay thế toàn bộ rau quả bằng thịt rán', 'Chất xơ gây ra bệnh táo bón', 'Vitamin chỉ có trong kẹo ngọt và nước ngọt']],
      ['Vai trò của các vi chất: Vitamin A, Vitamin D + Can-xi (Calcium), Sắt (Iron) & I-ốt (Iodine)', 'Thiếu Vitamin A → Quáng gà/khô mắt | Thiếu Vitamin D & Can-xi → Còi xương | Thiếu Sắt → Thiếu máu | Thiếu I-ốt → Bướu cổ', 'Phòng bệnh Dinh dưỡng', '🛡️ 4 Vi chất vàng', 'Mẹo nhớ cực nhanh: Vitamin A -> Mắt; Can-xi & Vitamin D -> Xương; Sắt -> Máu; Muối I-ốt -> Tuyến giáp (chống bướu cổ)!', ['Thiếu Vitamin A gây bệnh bướu cổ', 'Thiếu I-ốt gây bệnh khô mắt quáng gà', 'Thiếu Can-xi gây bệnh thiếu máu']],
      ['Đọc Tháp dinh dưỡng cân đối (Từ Đáy tháp lên Đỉnh tháp)', 'Đáy tháp (ăn đủ: Ngũ cốc, Rau quả) → Giữa tháp (ăn vừa phải: Thịt cá, Sữa) → Đỉnh tháp (ăn có mức độ: Dầu mỡ; ăn ÍT: Đường; ăn HẠN CHẾ: Muối)', 'Phòng bệnh Dinh dưỡng', '🔺 Tháp Dinh dưỡng', 'Ở đỉnh nhọn của tháp là Đường và Muối: ăn quá nhiều đường dễ gây béo phì, sâu răng; ăn quá mặn (nhiều muối) có hại cho thận và tim mạch!', ['Ở đỉnh tháp là nhóm thức ăn cần ăn nhiều nhất', 'Nên ăn thật nhiều muối và đường mỗi bữa', 'Rau xanh và hoa quả nằm ở đỉnh tháp (ăn thật ít)']],
      ['Phòng tránh bệnh Thừa cân - Béo phì ở học sinh', 'Nguyên nhân: Ăn quá nhiều đồ ngọt, thức ăn nhanh chiên rán, nước có ga và ÍT vận động | Phòng tránh: Ăn cân đối, tăng rau xanh, tập thể dục/thể thao 60 phút mỗi ngày', 'Phòng bệnh Dinh dưỡng', '🏃‍♂️ Cân bằng Năng lượng', 'Năng lượng nạp vào từ thức ăn cần cân đối với năng lượng tiêu hao qua vận động và học tập.', ['Nhịn ăn sáng hoàn toàn để giảm cân', 'Uống nước ngọt có ga thay nước lọc mỗi ngày', 'Ngồi xem tivi và chơi điện tử suốt 5 tiếng sau bữa tối']],
      ['Phòng tránh bệnh Suy dinh dưỡng thấp còi', 'Ăn đủ 3 bữa chính và bữa phụ, phối hợp đa dạng trên 15–20 loại thực phẩm từ cả 4 nhóm chất, tẩy giun định kỳ 6 tháng/lần', 'Phòng bệnh Dinh dưỡng', '🍲 Ăn đủ 4 nhóm chất', 'Bữa ăn hợp lý cần thay đổi món thường xuyên để cung cấp đủ chất và giúp ăn ngon miệng.', ['Chỉ ăn duy nhất 1 món yêu thích suốt cả tuần', 'Bỏ bữa sáng vì vội đi học', 'Không bao giờ ăn rau xanh và cá']],
      ['Thực phẩm An toàn & Vệ sinh an toàn thực phẩm', 'Chọn rau thịt tươi sạch có nguồn gốc rõ ràng; đồ hộp không bị phồng rỉ hay quá hạn sử dụng; không ăn cá nóc, khoai tây mọc mầm, nấm lạ', 'An toàn Thực phẩm & Đuối nước', '✅ Thực phẩm An toàn', 'Khoai tây đã mọc mầm xanh hoặc vỏ chuyển xanh chứa độc tố Solanine gây ngộ độc nên không được ăn!', ['Khoai tây mọc mầm cắt bỏ mầm đi ăn vẫn rất bổ', 'Đồ hộp bị phồng nắp và quá hạn 2 ngày vẫn ăn được', 'Thức ăn bày bán không che đậy cạnh đường bụi']],
      ['Nguyên tắc Vàng Phòng tránh Đuối nước cho học sinh', 'Chỉ bơi ở bể bơi có người lớn và cứu hộ giám sát; khởi động kỹ trước khi xuống nước; khi thấy người bị đuối nước phải HÔ HOÁN gọi người lớn và ném phao/sào dài (TUYỆT ĐỐI không tự nhảy xuống cứu!)', 'An toàn Thực phẩm & Đuối nước', '🛟 An toàn Bơi lội', 'Học sinh tuyệt đối không tự ý rủ nhau tắm ở sông, suối, ao, hồ, hố công trình và không nhảy xuống nước cứu bạn khi chưa có kỹ năng cứu hộ chuyên nghiệp!', ['Nhảy ngay xuống sông sâu để kéo bạn đang đuối nước', 'Tự rủ các bạn ra ao hồ vắng tắm mát buổi trưa', 'Xuống bể bơi ngay khi vừa chạy nắng đang ra nhiều mồ hôi']]
    ]
  }
];

/**
 * TRỌN BỘ 6 CHỦ ĐỀ TOÁN 4 - KẾT NỐI TRI THỨC VỚI CUỘC SỐNG
 * Mỗi Unit gồm đúng 10 mục công thức, quy tắc và bài toán trọng tâm.
 */
export const GRADE_4_MATH_UNITS: UnitSeed[] = [
  {
    id: 'math_g4_u1',
    subject: 'math',
    gradeNum: 4,
    unitName: 'Unit 1: Số tự nhiên lớp Triệu, Làm tròn số & Đơn vị Yến - Tạ - Tấn - Giây - Thế kỷ',
    description: 'Cấu tạo hàng và lớp (Lớp đơn vị, Lớp nghìn, Lớp triệu), làm tròn số đến hàng trăm nghìn và đổi đơn vị đo khối lượng, thời gian (Toán 4).',
    items: [
      ['3 Hàng trong Lớp đơn vị & 3 Hàng trong Lớp nghìn', 'Lớp đơn vị: Hàng đơn vị, Hàng chục, Hàng trăm | Lớp nghìn: Hàng nghìn, Hàng chục nghìn, Hàng trăm nghìn', 'Hàng và Lớp', '🔢 Lớp đơn vị & Nghìn', 'Khi viết số lớn, ta tách thành từng nhóm 3 chữ số từ phải sang trái (mỗi nhóm ứng với 1 lớp) để đọc và viết chính xác!', ['Mỗi lớp có 4 hàng', 'Lớp nghìn gồm hàng triệu và hàng chục triệu', 'Tách nhóm 3 chữ số từ trái sang phải']],
      ['3 Hàng trong Lớp triệu (Số có đến 9 chữ số)', 'Gồm: Hàng triệu (1.000.000 — 6 chữ số 0), Hàng chục triệu (10.000.000) và Hàng trăm triệu (100.000.000)', 'Hàng và Lớp', '💎 Lớp triệu (6 số 0)', '1 triệu = 1.000 nghìn = 1.000.000 (chữ số 1 và 6 chữ số 0).', ['1 triệu có 5 chữ số 0 (100.000)', 'Hàng trăm nghìn thuộc lớp triệu', '1 chục triệu có 6 chữ số 0']],
      ['Giá trị theo vị trí của chữ số trong số 452.708.139', 'Chữ số 5 ở hàng chục triệu có giá trị là 50.000.000; chữ số 7 ở hàng trăm nghìn có giá trị là 700.000', 'Hàng và Lớp', '🎯 Giá trị chữ số', 'Cùng một chữ số nhưng đứng ở hàng nào thì mang giá trị của hàng ấy (mỗi hàng liền kề bên trái gấp 10 lần hàng bên phải).', ['Chữ số 5 có giá trị là 5.000.000', 'Chữ số 7 có giá trị là 70.000', 'Chữ số 2 ở hàng trăm nghìn']],
      ['Quy tắc Làm tròn số đến Hàng trăm nghìn', 'Ta xét chữ số ở hàng ngay bên phải là HÀNG CHỤC NGHÌN: Nếu từ 5 trở lên (5, 6, 7, 8, 9) thì làm tròn LÊN; nếu từ 4 trở xuống (0, 1, 2, 3, 4) thì làm tròn XUỐNG', 'Làm tròn & So sánh số', '🔄 Làm tròn 100.000', 'Ví dụ: Làm tròn 368.400 đến hàng trăm nghìn (chữ số chục nghìn là 6 ≥ 5) → được 400.000; còn 342.900 (chữ số chục nghìn là 4 < 5) → được 300.000!', ['Làm tròn đến hàng trăm nghìn thì xét chữ số hàng trăm', '349.999 làm tròn đến hàng trăm nghìn được 400.000', 'Chữ số 5 thì làm tròn xuống']],
      ['Số lớn nhất và Số bé nhất có 6 chữ số khác nhau', 'Số lớn nhất có 6 chữ số khác nhau: 987.654 | Số bé nhất có 6 chữ số khác nhau: 102.345', 'Làm tròn & So sánh số', '🏆 987.654 & 102.345', 'Chú ý: Chữ số đứng đầu tiên bên trái của số tự nhiên nhiều chữ số không bao giờ được bằng 0 (nên số bé nhất bắt đầu bằng 1, rồi mới đến 0: 102.345)!', ['Số bé nhất có 6 chữ số khác nhau là 012.345', 'Số bé nhất có 6 chữ số khác nhau là 123.456', 'Số lớn nhất có 6 chữ số khác nhau là 999.999']],
      ['Đổi đơn vị đo Khối lượng: Yến, Tạ, Tấn, Ki-lô-gam', '1 yến = 10 kg | 1 tạ = 10 yến = 100 kg | 1 tấn = 10 tạ = 100 yến = 1.000 kg', 'Đo Khối lượng & Thời gian', '⚖️ Tấn - Tạ - Yến - Kg', 'Bảng đơn vị khối lượng từ lớn đến bé: Tấn → Tạ → Yến → Kg → Hg → Dag → Gam (mỗi đơn vị liền kề gấp/kém nhau 10 lần).', ['1 tấn = 100 kg', '1 tạ = 10 kg', '1 yến = 100 kg']],
      ['Đổi đơn vị đo Khối lượng có hai tên đơn vị: 4 tấn 25 kg', '4 tấn 25 kg = 4.000 kg + 25 kg = 4.025 kg (Cẩn thận chữ số 0 ở hàng trăm!)', 'Đo Khối lượng & Thời gian', '⚠️ 4 tấn 25kg = 4025kg', 'Vì 1 tấn = 1.000 kg nên 4 tấn = 4.000 kg, cộng thêm 25 kg bằng 4.025 kg (tránh nhầm thành 425 kg!).', ['= 425 kg', '= 4.250 kg', '= 40.025 kg']],
      ['Đơn vị đo Thời gian: Giây, Phút, Giờ, Ngày', '1 phút = 60 giây | 1 giờ = 60 phút = 3.600 giây | 1 ngày = 24 giờ', 'Đo Khối lượng & Thời gian', '⏱️ 1 phút = 60 giây', 'Ví dụ: 3 phút 15 giây = 3 × 60 + 15 = 180 + 15 = 195 giây.', ['1 phút = 100 giây', '3 phút 15 giây = 315 giây', '1 giờ = 100 phút']],
      ['Đơn vị Thế kỷ (1 Thế kỷ = 100 năm) & Cách tính Thế kỷ của một năm', '1 thế kỷ = 100 năm | Mẹo tính: Bỏ 2 chữ số cuối, nếu 2 chữ số cuối là "00" thì giữ nguyên số đầu; nếu khác "00" thì lấy số đầu CỘNG THÊM 1!', 'Đo Khối lượng & Thời gian', '🏛️ Tính Thế kỷ (+1)', 'Ví dụ: Năm 1945 (2 số cuối 45 ≠ 00 → 19 + 1 = Thế kỷ XX / 20); Năm 2000 (2 số cuối là 00 → Thế kỷ XX / 20); Năm 2026 → 20 + 1 = Thế kỷ XXI (21)!', ['Năm 2000 thuộc thế kỷ XXI (21)', 'Năm 1945 thuộc thế kỷ XIX (19)', 'Năm 938 thuộc thế kỷ IX (9)']],
      ['Các mốc Lịch sử Việt Nam đổi sang Thế kỷ La Mã', 'Khởi nghĩa Hai Bà Trưng (năm 40) → Thế kỷ I | Chiến thắng Bạch Đằng (năm 938) → Thế kỷ X | Bác Hồ đọc Tuyên ngôn Độc lập (năm 1945) → Thế kỷ XX', 'Đo Khối lượng & Thời gian', '🇻🇳 Mốc Thế kỷ Lịch sử', 'Năm 40 (0 + 1 = Thế kỷ I); Năm 938 (9 + 1 = Thế kỷ X); Năm 1010 dời đô về Thăng Long (10 + 1 = Thế kỷ XI)!', ['Năm 938 thuộc thế kỷ IX', 'Năm 1010 thuộc thế kỷ X', 'Năm 40 thuộc thế kỷ IV']]
    ]
  },

  {
    id: 'math_g4_u2',
    subject: 'math',
    gradeNum: 4,
    unitName: 'Unit 2: Các loại Góc (Nhọn, Vuông, Tù, Bẹt) & Đường thẳng Vuông góc, Song song',
    description: 'Đơn vị đo góc (độ °), thước đo góc, phân loại 4 loại góc và tính chất hai đường thẳng vuông góc, hai đường thẳng song song (Toán 4).',
    items: [
      ['Góc vuông (Số đo bằng đúng 90°)', 'Góc có số đo bằng 90° (Kiểm tra bằng góc vuông của ê-ke hoặc thước đo góc)', '4 Loại Góc', '📐 Góc vuông = 90°', 'Ví dụ: Kim giờ và kim phút đồng hồ lúc 3 giờ đúng hoặc 9 giờ đúng tạo thành một góc vuông 90°.', ['Có số đo bằng 180°', 'Nhỏ hơn 90°', 'Lớn hơn 90°']],
      ['Góc nhọn (Số đo bé hơn Góc vuông: 0° < α < 90°)', 'Mọi góc có số đo nhỏ hơn 90° (như góc 30°, 45°, 60°, 85°) đều là Góc nhọn', '4 Loại Góc', '📐 Góc nhọn < 90°', 'Kim đồng hồ lúc 1 giờ hoặc 2 giờ đúng tạo thành góc nhọn.', ['Bằng đúng 90°', 'Lớn hơn 90°', 'Góc 95° là góc nhọn']],
      ['Góc tù (Lớn hơn Góc vuông nhưng bé hơn Góc bẹt: 90° < α < 180°)', 'Mọi góc có số đo từ trên 90° đến dưới 180° (như góc 100°, 120°, 135°, 150°) đều là Góc tù', '4 Loại Góc', '📐 90° < Góc tù < 180°', 'Kim đồng hồ lúc 4 giờ hoặc 5 giờ đúng tạo thành góc tù.', ['Nhỏ hơn 90°', 'Bằng đúng 180°', 'Góc 80° là góc tù']],
      ['Góc bẹt (Bằng hai góc vuông: Số đo bằng đúng 180°)', 'Hai cạnh của góc bẹt là hai tia đối nhau tạo thành một đường thẳng (Số đo = 180° = 2 × 90°)', '4 Loại Góc', '📏 Góc bẹt = 180°', 'Kim giờ và kim phút đồng hồ lúc 6 giờ đúng tạo thành góc bẹt 180°.', ['Bằng đúng 90°', 'Bằng 360°', 'Nhỏ hơn góc tù']],
      ['So sánh độ lớn của 4 loại Góc theo thứ tự tăng dần', 'Góc nhọn (< 90°) < Góc vuông (= 90°) < Góc tù (90°–180°) < Góc bẹt (= 180°)', '4 Loại Góc', '📊 Nhọn < Vuông < Tù < Bẹt', 'Góc bẹt lớn gấp đôi góc vuông; mọi góc tù luôn lớn hơn mọi góc nhọn.', ['Góc tù < Góc vuông < Góc nhọn', 'Góc bẹt < Góc tù', 'Góc vuông lớn hơn góc tù']],
      ['Cách sử dụng Thước đo góc để đo số đo góc đỉnh O', 'Đặt tâm của thước trùng với đỉnh O của góc, một cạnh của góc đi qua vạch số 0° của thước, cạnh còn lại chỉ vào vạch nào ở cùng vòng chia thì đó là số đo góc!', 'Đo Góc & Đường thẳng', '🧭 Cách đặt Thước đo góc', 'Lưu ý đọc đúng vòng số (vòng trong hoặc vòng ngoài) bắt đầu từ vạch 0° mà cạnh thứ nhất đi qua!', ['Đặt mép ngoài thước trùng với đỉnh O', 'Đọc vòng số bất kỳ không cần nhìn vạch 0°', 'Mọi góc trên thước đều bằng 90°']],
      ['Hai đường thẳng Vuông góc (Ký hiệu ⊥)', 'Cắt nhau và trong các góc tạo thành có một góc vuông (suy ra cả 4 góc tại giao điểm đều là góc vuông 90°)', 'Đo Góc & Đường thẳng', '➕ Hai đường Vuông góc', 'Ta dùng hai cạnh góc vuông của thước ê-ke để kiểm tra hoặc vẽ hai đường thẳng vuông góc với nhau.', ['Không bao giờ cắt nhau', 'Cắt nhau tạo góc 45°', 'Luôn nằm ngang song song']],
      ['Hai đường thẳng Song song (Ký hiệu //)', 'Hai đường thẳng trên cùng một mặt phẳng KHÔNG BAO GIỜ CẮT NHAU dù kéo dài mãi về hai phía', 'Đo Góc & Đường thẳng', '⏸️ Hai đường Song song', 'Ví dụ: Hai cạnh đối diện của trang sách, khung cửa sổ chữ nhật, hoặc hai thanh ray thẳng của đường tàu.', ['Cắt nhau tại 1 điểm ở xa', 'Tạo với nhau 4 góc vuông', 'Chỉ có độ dài 10 cm']],
      ['Quan hệ giữa Tính vuông góc và Tính song song', 'Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng SONG SONG với nhau!', 'Đo Góc & Đường thẳng', '🔗 Cùng ⊥ c ⇒ a // b', 'Đây là cách dùng thước ê-ke và thước thẳng để vẽ đường thẳng đi qua điểm A và song song với đường thẳng cho trước.', ['Cùng vuông góc với đường thứ ba thì cắt nhau', 'Cùng song song với đường thứ ba thì vuông góc nhau', 'Tạo thành hình tam giác']],
      ['Số góc vuông, góc nhọn, góc tù trong một Hình chữ nhật có 1 đường chéo', '1 đường chéo chia Hình chữ nhật thành 2 tam giác vuông: có 2 góc vuông gốc + 4 góc nhọn mới (tổng cộng trên hình có nhiều góc nhọn và góc vuông)', 'Đo Góc & Đường thẳng', '🟧 Đếm góc trên hình', 'Khi đếm góc trên hình vẽ phức tạp, nhớ đếm cả các góc đơn lẻ và góc ghép bởi hai góc nhỏ kề nhau!', ['Hình chữ nhật có 4 góc tù', 'Đường chéo tạo ra thêm 4 góc tù', 'Tam giác vuông có 2 góc vuông']]
    ]
  },

  {
    id: 'math_g4_u3',
    subject: 'math',
    gradeNum: 4,
    unitName: 'Unit 3: Số trung bình cộng, Biểu thức chữ & Bài toán Tìm hai số khi biết Tổng và Hiệu',
    description: 'Tính chất Giao hoán/Kết hợp, Biểu thức có chứa chữ, Số trung bình cộng và giải toán có lời văn Tổng - Hiệu (Toán 4).',
    items: [
      ['Quy tắc tìm Số trung bình cộng của nhiều số', 'Số trung bình cộng = (Tổng của tất cả các số đó) : (Số các số hạng)', 'Trung bình cộng', '📊 TBC = Tổng : Số số hạng', 'Ví dụ: Trung bình cộng của 4 số (12; 15; 18; 23) là (12 + 15 + 18 + 23) : 4 = 68 : 4 = 17 (chú ý có 4 số thì chia cho 4!).', ['Lấy tổng của 4 số đem chia cho 2', 'Lấy số đầu cộng số cuối', 'Lấy tích các số chia cho số số hạng']],
      ['Tìm Tổng của n số khi đã biết Số trung bình cộng', 'Tổng của n số = (Số trung bình cộng) × n (Số các số hạng)', 'Trung bình cộng', '✖️ Tổng = TBC × n', 'Ví dụ: Trung bình cộng của 3 số là 25 → Tổng của 3 số đó là 25 × 3 = 75! Công thức ngược này giúp tìm số còn thiếu cực nhanh.', ['Tổng = TBC : n', 'Tổng = TBC + n', 'Tổng = TBC × 2']],
      ['Mẹo tìm nhanh Trung bình cộng của Dãy số cách đều (Số lẻ số hạng)', 'Trung bình cộng của dãy số cách đều có số lẻ số hạng đúng bằng SỐ ĐỨNG CHÍNH GIỮA (hoặc bằng [Số đầu + Số cuối] : 2)', 'Trung bình cộng', '⚡ Số chính giữa', 'Ví dụ: Trung bình cộng của 5 số (10; 12; 14; 16; 18) chính bằng số ở giữa là 14 (hoặc [10 + 18] : 2 = 14)!', ['Bằng số lớn nhất trong dãy', 'Bằng tổng số đầu và số cuối', 'Bằng hiệu số cuối trừ số đầu']],
      ['Công thức bài toán Tìm hai số khi biết Tổng (S) và Hiệu (D)', 'Cách 1: Số bé = (Tổng - Hiệu) : 2 → Số lớn = Số bé + Hiệu | Cách 2: Số lớn = (Tổng + Hiệu) : 2 → Số bé = Tổng - Số lớn', 'Toán Tổng - Hiệu', '⚖️ (Tổng ± Hiệu) : 2', 'Kiểm tra kết quả sau khi giải: Cộng hai số lại phải bằng Tổng, lấy số lớn trừ số bé phải đúng bằng Hiệu!', ['Số bé = (Tổng + Hiệu) : 2', 'Số lớn = Tổng + Hiệu (quên chia 2)', 'Số bé = Tổng : 2 - Hiệu']],
      ['Xác định Tổng và Hiệu ẩn trong bài toán Hình chữ nhật', 'Biết Chu vi P và Chiều dài hơn Chiều rộng d → Tổng (a + b) chính là NỬA CHU VI (P : 2), còn Hiệu (a - b) là d!', 'Toán Tổng - Hiệu', '🟧 Nửa chu vi = Tổng', 'Sai lầm hay gặp nhất của học sinh: Lấy cả Chu vi P làm Tổng! Nhớ phải tính Nửa chu vi = P : 2 trước để tìm Tổng (Dài + Rộng).', ['Tổng của chiều dài và chiều rộng là cả Chu vi P', 'Nửa chu vi là Hiệu của chiều dài và chiều rộng', 'Diện tích bằng (Tổng + Hiệu) : 2']],
      ['Xác định Hiệu ẩn trong dãy số tự nhiên / số chẵn / số lẻ liên tiếp', 'Hai số tự nhiên liên tiếp hơn kém nhau 1 đơn vị (Hiệu = 1) | Hai số chẵn (hoặc hai số lẻ) liên tiếp hơn kém nhau 2 đơn vị (Hiệu = 2)!', 'Toán Tổng - Hiệu', '🔑 Hiệu ẩn (1 hoặc 2)', 'Ví dụ: Tổng của hai số lẻ liên tiếp là 40 → Biết ngay Tổng = 40 và Hiệu = 2 → Số bé = (40 - 2) : 2 = 19, Số lớn = 21!', ['Hai số lẻ liên tiếp có hiệu bằng 1', 'Hai số chẵn liên tiếp có hiệu bằng 4', 'Không tìm được hiệu của hai số liên tiếp']],
      ['Bài toán Tuổi của Bố/Mẹ và Con qua các năm (Hiệu số tuổi không đổi)', 'Khi mỗi năm mỗi người đều tăng thêm 1 tuổi thì HIỆU SỐ TUỔI giữa hai người luôn KHÔNG ĐỔI theo thời gian!', 'Toán Tổng - Hiệu', '🎂 Hiệu tuổi không đổi', 'Mẹ hơn con 28 tuổi ở hiện tại thì 5 năm trước hay 10 năm sau mẹ vẫn hơn con đúng 28 tuổi (nhưng Tổng số tuổi của hai mẹ con mỗi năm sẽ tăng thêm 2 tuổi!).', ['5 năm sau mẹ hơn con thêm 5 tuổi nữa', 'Sau 3 năm tổng số tuổi của hai mẹ con chỉ tăng 3 tuổi', 'Hiệu số tuổi giảm dần theo từng năm']],
      ['Tính chất Giao hoán & Kết hợp của Phép cộng và Phép nhân', 'Giao hoán: a + b = b + a; a × b = b × a | Kết hợp: (a + b) + c = a + (b + c); (a × b) × c = a × (b × c)', 'Biểu thức chữ & Tính nhanh', '🔄 Ghép cặp tròn chục/trăm', 'Ứng dụng để ghép các cặp số đặc biệt khi tính nhẩm: 2 × 5 = 10; 4 × 25 = 100; 8 × 125 = 1.000!', ['Áp dụng giao hoán cho phép trừ: a - b = b - a', '4 × 25 = 1.000', '8 × 125 = 100']],
      ['Quy tắc Nhân một số với một Tổng (hoặc một Hiệu) để tính bằng cách thuận tiện', 'a × (b + c) = a × b + a × c | a × (b - c) = a × b - a × c (Đặt thừa số chung a ra ngoài ngoặc!)', 'Biểu thức chữ & Tính nhanh', '✨ a×b + a×c = a×(b+c)', 'Ví dụ: 37 × 64 + 37 × 36 = 37 × (64 + 36) = 37 × 100 = 3.700! Nếu gặp 45 × 99 + 45 thì viết thành 45 × 99 + 45 × 1 = 45 × (99 + 1) = 4.500!', ['37 × 64 + 37 × 36 = (37 + 37) × (64 + 36)', '45 × 99 + 45 = 45 × (99 + 0)', 'a × (b + c) = a × b + c']],
      ['Biểu thức có chứa một chữ, hai chữ, ba chữ (Ví dụ: P = (a + b) × 2)', 'Khi thay chữ bằng số cụ thể, ta tính được một giá trị của biểu thức chữ đó (chú ý thực hiện đúng thứ tự phép tính)', 'Biểu thức chữ & Tính nhanh', '📝 Thay chữ bằng số', 'Ví dụ: Với m = 10, n = 5, p = 2 thì giá trị biểu thức m + n × p = 10 + 5 × 2 = 10 + 10 = 20 (nhân trước cộng sau!).', ['m + n × p = (10 + 5) × 2 = 30', 'Biểu thức chứa chữ không tính được giá trị', 'Luôn tính từ trái sang phải bất kể phép nhân']]
    ]
  },

  {
    id: 'math_g4_u4',
    subject: 'math',
    gradeNum: 4,
    unitName: 'Unit 4: Hình bình hành, Hình thoi & Đơn vị đo Diện tích (cm², dm², m², mm²)',
    description: 'Đặc điểm cạnh, góc của Hình bình hành và Hình thoi; hệ thống đơn vị đo diện tích hơn kém nhau 100 lần và bài toán lát gạch nền nhà (Toán 4).',
    items: [
      ['Đặc điểm nhận biết Hình bình hành', 'Có HAI cặp cạnh đối diện SONG SONG và BẰNG NHAU (Các góc đối diện cũng bằng nhau)', 'Hình bình hành & Hình thoi', '▱ Hình bình hành', 'Chu vi hình bình hành có độ dài hai cạnh kề a và b giống hệt công thức chu vi hình chữ nhật: P = (a + b) × 2!', ['Chỉ có 1 cặp cạnh đối diện song song', 'Bốn cạnh bắt buộc phải bằng nhau luôn', 'Bốn góc bắt buộc đều là góc vuông 90°']],
      ['Đặc điểm nhận biết Hình thoi', 'Có HAI cặp cạnh đối diện song song và BỐN CẠNH CÓ ĐỘ DÀI BẰNG NHAU (Hai đường chéo vuông góc với nhau tại trung điểm mỗi đường)', 'Hình bình hành & Hình thoi', '♦️ Hình thoi (4 cạnh =)', 'Chu vi hình thoi có độ dài cạnh a là: P = a × 4 (giống công thức chu vi hình vuông!).', ['Chỉ có 2 cạnh đối bằng nhau', 'Hai đường chéo song song với nhau', 'Có 3 cạnh bằng nhau']],
      ['So sánh điểm giống và khác nhau giữa Hình vuông và Hình thoi', 'Giống nhau: Đều có 4 cạnh bằng nhau và các cặp cạnh đối song song | Khác nhau: Hình vuông có 4 góc đều là góc vuông 90°, còn Hình thoi thường có 2 góc nhọn và 2 góc tù', 'Hình bình hành & Hình thoi', '🟦 vs ♦️ Vuông & Thoi', 'Hình vuông thực chất là một hình thoi đặc biệt có 4 góc vuông (và cũng là hình chữ nhật đặc biệt có 4 cạnh bằng nhau)!', ['Hình thoi luôn có 4 góc vuông', 'Hình vuông có 2 cạnh dài và 2 cạnh ngắn', 'Hai đường chéo hình vuông không vuông góc']],
      ['Đơn vị Đề-xi-mét vuông (dm²) & Quan hệ với Xăng-ti-mét vuông (cm²)', '1 dm² là diện tích hình vuông có cạnh dài 1 dm (10 cm) → 1 dm² = 10 × 10 = 100 cm²', 'Đơn vị đo Diện tích', '📏 1 dm² = 100 cm²', 'Hai đơn vị đo diện tích liền kề luôn gấp hoặc kém nhau 100 LẦN (vì diện tích là cạnh × cạnh: 10 × 10 = 100)!', ['1 dm² = 10 cm²', '1 dm² = 1.000 cm²', '100 cm² = 10 dm²']],
      ['Đơn vị Mét vuông (m²) & Đổi sang dm², cm²', '1 m² = 100 dm² = 10.000 cm² (1 m² là diện tích hình vuông có cạnh dài 1 m)', 'Đơn vị đo Diện tích', '🗺️ 1 m² = 100 dm²', 'Ví dụ: 5 m² 8 dm² = 500 dm² + 8 dm² = 508 dm² (cẩn thận không viết nhầm thành 58 dm²!).', ['1 m² = 10 dm²', '5 m² 8 dm² = 58 dm²', '1 m² = 1.000 cm²']],
      ['Đơn vị Mi-li-mét vuông (mm²) — Đo diện tích rất nhỏ', '1 cm² = 100 mm² | 1 dm² = 10.000 mm² | 1 m² = 1.000.000 mm²', 'Đơn vị đo Diện tích', '🔬 1 cm² = 100 mm²', 'Dãy đơn vị đo diện tích từ lớn xuống bé: m² → dm² → cm² → mm² (mỗi bậc liền kề nhân với 100).', ['1 cm² = 10 mm²', '1 mm² = 100 cm²', '1 dm² = 100 mm²']],
      ['Đổi từ đơn vị diện tích nhỏ sang đơn vị diện tích lớn hơn', '100 mm² = 1 cm² | 100 cm² = 1 dm² | 100 dm² = 1 m² (Chia cho 100 mỗi bậc liền kề)', 'Đơn vị đo Diện tích', '➗ Chia 100 mỗi bậc', 'Ví dụ: 3.400 dm² = 34 m²; còn 705 cm² = 700 cm² + 5 cm² = 7 dm² 5 cm².', ['3.400 dm² = 340 m²', '705 cm² = 70 dm² 5 cm²', '1.000 cm² = 1 m²']],
      ['Bài toán Tính số viên gạch vuông cần để lát kín nền căn phòng Hình chữ nhật', 'Bước 1: Tính diện tích nền phòng và diện tích 1 viên gạch (đổi về CÙNG ĐƠN VỊ ĐO, thường là dm² hoặc cm²) → Bước 2: Số viên gạch = (Diện tích nền phòng) : (Diện tích 1 viên gạch)', 'Toán Thực tế Diện tích', '🧱 Số gạch = S_phòng : S_gạch', 'Ví dụ: Phòng rộng 24 m² = 2.400 dm², lát bằng gạch vuông cạnh 4 dm (diện tích 1 viên = 4×4 = 16 dm²) → Cần 2.400 : 16 = 150 viên gạch!', ['Lấy diện tích phòng (m²) chia cho cạnh viên gạch (dm) luôn', 'Diện tích 1 viên gạch cạnh 4 dm là 4 × 4 = 8 dm²', 'Không cần đổi diện tích phòng và gạch về cùng đơn vị']],
      ['Tính Diện tích hình ghép từ nhiều Hình chữ nhật / Hình vuông', 'Chia hình phức tạp thành các hình chữ nhật hoặc hình vuông nhỏ không chồng lên nhau, tính diện tích từng hình rồi CỘNG LẠI', 'Toán Thực tế Diện tích', '🧩 Chia nhỏ rồi Cộng S', 'Hoặc có thể bao quanh thành một hình chữ nhật lớn rồi trừ đi phần diện tích khuyết ở góc.', ['Chỉ cần tính chu vi của hình lớn', 'Diện tích hình ghép luôn bằng tích tất cả các cạnh', 'Không thể tính diện tích hình chữ L']],
      ['Phân biệt khi nào số đo tăng 10 lần (Độ dài) và khi nào tăng 100 lần (Diện tích)', 'Độ dài (m, dm, cm, mm): mỗi đơn vị liền kề ứng với 1 chữ số (gấp 10 lần) | Diện tích (m², dm², cm², mm²): có số mũ 2 nên mỗi đơn vị liền kề ứng với 2 chữ số (gấp 100 lần)!', 'Đơn vị đo Diện tích', '💡 Mũ 2 → Gấp 100 lần', 'Mẹo nhìn số mũ "²": Thấy mũ 2 ở trên đơn vị (m², dm², cm²) là nhớ ngay tới 2 chữ số 0 (100)!', ['Đơn vị độ dài và diện tích đều gấp nhau 10 lần', '1 m = 100 dm và 1 m² = 10 dm²', '1 cm² = 20 mm²']]
    ]
  },

  {
    id: 'math_g4_u5',
    subject: 'math',
    gradeNum: 4,
    unitName: 'Unit 5: Phân số — Khái niệm, Tính chất cơ bản, Rút gọn, Quy đồng & So sánh Phân số',
    description: 'Tử số, Mẫu số, liên hệ giữa Phân số và phép chia số tự nhiên, rút gọn về phân số tối giản, quy đồng mẫu số và so sánh phân số (Toán 4).',
    items: [
      ['Cấu tạo và Ý nghĩa của Phân số a/b (với a, b là số tự nhiên và mẫu số b ≠ 0)', 'Mẫu số b (dưới gạch ngang) cho biết hình/đơn vị được chia thành b phần bằng nhau | Tử số a (trên gạch ngang) cho biết đã lấy hay tô màu a phần như thế', 'Khái niệm Phân số', '🍕 Tử số / Mẫu số (b≠0)', 'Điều kiện bắt buộc của mọi phân số: Mẫu số (số ở dưới) KHÔNG BAO GIỜ được bằng 0!', ['Mẫu số viết ở trên, tử số viết ở dưới', 'Mẫu số của phân số có thể bằng 0', 'Phân số 3/5 đọc là năm phần ba']],
      ['Thương của phép chia số tự nhiên viết dưới dạng Phân số: a : b = a/b', 'Mọi phép chia hai số tự nhiên (số chia b ≠ 0) đều viết được thành phân số có Tử số là Số bị chia và Mẫu số là Số chia (Ví dụ: 3 : 4 = 3/4; 9 : 1 = 9/1 = 9)', 'Khái niệm Phân số', '➗ a : b = a / b', 'Mọi số tự nhiên a đều có thể viết thành một phân số có tử số là chính nó và mẫu số bằng 1: a = a/1!', ['3 : 4 = 4/3 (Số chia làm tử số)', 'Số tự nhiên 5 viết thành phân số là 1/5', 'Không thể chia số bé cho số lớn']],
      ['So sánh Phân số với số 1 (Phân số < 1, = 1 và > 1)', 'Tử số < Mẫu số ⇔ Phân số < 1 (VD: 3/5 < 1) | Tử số = Mẫu số ⇔ Phân số = 1 (VD: 5/5 = 1) | Tử số > Mẫu số ⇔ Phân số > 1 (VD: 7/5 > 1)', 'So sánh Phân số', '⚖️ So sánh với 1', 'Nhờ so sánh bắc cầu qua số 1, ta so sánh nhẩm cực nhanh: 4/5 < 1 < 6/5 ⇒ 4/5 < 6/5 mà không cần quy đồng!', ['Tử số nhỏ hơn mẫu số thì phân số lớn hơn 1', 'Phân số 8/8 lớn hơn 1', '3/4 > 5/4']],
      ['Tính chất cơ bản của Phân số (Hai phân số bằng nhau)', 'Nếu NHÂN (hoặc CHIA hết) cả Tử số và Mẫu số của một phân số cho cùng một số tự nhiên khác 0 thì được một phân số mới BẰNG phân số đã cho!', 'Rút gọn & Quy đồng', '🔗 (a×m)/(b×m) = a/b', 'Chú ý: Tính chất này chỉ đúng với phép NHÂN và phép CHIA, tuyệt đối không đúng khi cộng hoặc trừ cùng một số vào tử và mẫu!', ['Cộng cả tử và mẫu với cùng số 2 thì phân số không đổi', '2/3 = (2+5)/(3+5) = 7/8', 'Chỉ nhân tử số mà giữ nguyên mẫu số thì phân số vẫn bằng nhau']],
      ['Rút gọn Phân số về Phân số tối giản', 'Chia cả tử số và mẫu số cho ước chung lớn hơn 1 của chúng cho đến khi thu được Phân số tối giản (tử và mẫu không cùng chia hết cho số tự nhiên nào lớn hơn 1)', 'Rút gọn & Quy đồng', '✂️ Phân số tối giản', 'Ví dụ: Rút gọn 18/24 bằng cách chia cả tử và mẫu cho 6 → 18/24 = (18:6)/(24:6) = 3/4 (phân số tối giản).', ['Phân số 6/9 đã là phân số tối giản', 'Rút gọn 12/16 được 6/8 là dừng lại', 'Chia tử số cho 2 và chia mẫu số cho 3']],
      ['Quy đồng mẫu số hai phân số (Trường hợp mẫu số này chia hết cho mẫu số kia)', 'Chọn ngay MẪU SỐ LỚN làm Mẫu số chung; lấy mẫu số lớn chia cho mẫu số bé được thương k, rồi nhân cả tử và mẫu của phân số có mẫu bé với k!', 'Rút gọn & Quy đồng', '🎯 Mẫu số chung (Bội)', 'Ví dụ: Quy đồng 2/3 và 5/12 → Vì 12 : 3 = 4 nên Mẫu số chung là 12; ta chỉ cần biến đổi 2/3 = (2×4)/(3×4) = 8/12 và giữ nguyên 5/12!', ['Phải lấy 3 × 12 = 36 làm mẫu số chung duy nhất', 'Nhân cả tử và mẫu của 5/12 với 4', '2/3 quy đồng mẫu 12 thành 2/12']],
      ['So sánh hai Phân số có CÙNG MẪU SỐ', 'Trong hai phân số có cùng mẫu số: Phân số nào có TỬ SỐ LỚN HƠN thì phân số đó LỚN HƠN (Ví dụ: 5/9 > 2/9)', 'So sánh Phân số', '🔼 Cùng Mẫu: Xét Tử', 'Cùng chia chiếc bánh thành 9 phần bằng nhau, lấy 5 phần (5/9) đương nhiên nhiều hơn lấy 2 phần (2/9)!', ['Cùng mẫu số, tử số lớn hơn thì phân số bé hơn', '5/9 < 2/9', '4/7 > 6/7']],
      ['So sánh hai Phân số có CÙNG TỬ SỐ (Luật ngược cực kỳ quan trọng!)', 'Trong hai phân số (dương) có cùng tử số: Phân số nào có MẪU SỐ BÉ HƠN thì phân số đó LỚN HƠN! (Ví dụ: 3/4 > 3/7)', 'So sánh Phân số', '🔽 Cùng Tử: Mẫu bé → Lớn hơn!', 'Hiểu bản chất: Cùng 3 cái bánh đem chia cho 4 người (3/4) thì mỗi phần sẽ TO HƠN đem chia cho 7 người (3/7)!', ['Cùng tử số, mẫu số lớn hơn thì phân số lớn hơn', '1/8 > 1/2', '3/7 > 3/4']],
      ['So sánh hai Phân số KHÁC mẫu số', 'Ta QUY ĐỒNG mẫu số hai phân số đó (hoặc rút gọn / quy đồng tử số / so sánh qua số trung gian 1) rồi so sánh hai phân số cùng mẫu mới!', 'So sánh Phân số', '🔄 Quy đồng rồi So sánh', 'Ví dụ: So sánh 3/4 và 5/8 → Quy đồng 3/4 = 6/8; vì 6/8 > 5/8 nên 3/4 > 5/8.', ['Lấy tử so sánh với tử, mẫu lớn hơn thì lớn hơn luôn', '3/4 < 5/8 vì 3 < 5 và 4 < 8', 'Cộng tử với mẫu rồi so sánh']],
      ['Viết phân số biểu thị phần còn lại của một đơn vị (1 - a/b)', 'Nếu toàn bộ công việc hoặc tấm vải coi là 1 đơn vị (= b/b), đã dùng hết a/b thì phần còn lại là (b - a)/b!', 'Khái niệm Phân số', '🧩 Phần còn lại = (b-a)/b', 'Ví dụ: Một quyển truyện dày, bạn An đã đọc được 3/5 quyển truyện → Phần chưa đọc còn lại là 1 - 3/5 = 5/5 - 3/5 = 2/5 quyển truyện.', ['Còn lại 3/5 quyển truyện', 'Lấy 5 - 3 = 2 quyển truyện', 'Phần còn lại là 1/5']]
    ]
  },

  {
    id: 'math_g4_u6',
    subject: 'math',
    gradeNum: 4,
    unitName: 'Unit 6: Bốn phép tính Cộng, Trừ, Nhân, Chia Phân số & Tìm phân số của một số',
    description: 'Quy tắc Cộng, Trừ, Nhân, Chia hai phân số, tính giá trị biểu thức phân số và giải bài toán Tìm phân số của một số (Toán 4).',
    items: [
      ['Cộng hai phân số CÙNG mẫu số: a/m + b/m', 'a/m + b/m = (a + b) / m (Cộng hai tử số với nhau và GIỮ NGUYÊN mẫu số m)', 'Cộng & Trừ Phân số', '➕ (a + b) / m', 'Ví dụ: 3/8 + 1/8 = (3 + 1)/8 = 4/8 = 1/2 (Nhớ rút gọn kết quả cuối cùng về phân số tối giản nhé!).', ['Cộng cả tử với tử và mẫu với mẫu: 3/8 + 1/8 = 4/16', 'Nhân hai tử số rồi giữ nguyên mẫu', 'Giữ nguyên tử số và cộng hai mẫu số']],
      ['Trừ hai phân số CÙNG mẫu số: a/m - b/m', 'a/m - b/m = (a - b) / m (Lấy tử số thứ nhất trừ đi tử số thứ hai và GIỮ NGUYÊN mẫu số m)', 'Cộng & Trừ Phân số', '➖ (a - b) / m', 'Ví dụ: 7/9 - 4/9 = (7 - 4)/9 = 3/9 = 1/3.', ['Trừ cả tử và mẫu: 7/9 - 4/9 = 3/0', '7/9 - 4/9 = 3/18', 'Lấy mẫu trừ tử']],
      ['Cộng hoặc Trừ hai phân số KHÁC mẫu số', 'Bước 1: QUY ĐỒNG mẫu số hai phân số → Bước 2: Cộng (hoặc trừ) hai tử số mới và giữ nguyên mẫu số chung!', 'Cộng & Trừ Phân số', '🔄 Quy đồng trước khi ±', 'Ví dụ: 1/2 + 1/6 = 3/6 + 1/6 = 4/6 = 2/3. Tuyệt đối không bao giờ cộng/trừ tử số khi hai mẫu số chưa bằng nhau!', ['1/2 + 1/6 = (1+1)/(2+6) = 2/8', 'Không cần quy đồng khi trừ phân số', 'Giữ nguyên mẫu số bé rồi cộng hai tử số']],
      ['Cộng hoặc Trừ một Số tự nhiên với một Phân số: n ± a/b', 'Đổi số tự nhiên n thành phân số có mẫu số là b (n = [n × b]/b) rồi thực hiện cộng hoặc trừ hai phân số cùng mẫu số b!', 'Cộng & Trừ Phân số', '🔢 n ± a/b = (n·b ± a)/b', 'Ví dụ cực nhanh: 2 + 3/5 = 10/5 + 3/5 = 13/5; và 3 - 4/7 = 21/7 - 4/7 = 17/7!', ['2 + 3/5 = (2+3)/5 = 5/5 = 1', '3 - 4/7 = (4-3)/7 = 1/7', '2 + 3/5 = 2/5 + 3/5']],
      ['Phép Nhân hai phân số: (a/b) × (c/d)', '(a/b) × (c/d) = (a × c) / (b × d) (Lấy Tử số nhân với Tử số, Mẫu số nhân với Mẫu số — KHÔNG cần quy đồng!)', 'Nhân & Chia Phân số', '✖️ Tử × Tử / Mẫu × Mẫu', 'Mẹo tính nhanh: Nên giản ước (chia nhẩm) các thừa số chung ở trên tử và dưới mẫu trước khi nhân để số không bị to!', ['Phép nhân phân số bắt buộc phải quy đồng mẫu số trước', 'Cùng mẫu số thì nhân hai tử và giữ nguyên mẫu: 2/5 × 3/5 = 6/5', 'Lấy tử thứ nhất nhân mẫu thứ hai']],
      ['Nhân một Phân số với một Số tự nhiên: (a/b) × n hoặc n × (a/b)', '(a/b) × n = (a × n) / b (Nhân số tự nhiên n với TỬ SỐ và giữ nguyên mẫu số b!)', 'Nhân & Chia Phân số', '✖️ (a × n) / b', 'Ví dụ: 3/7 × 2 = (3 × 2)/7 = 6/7 (Cẩn thận: không được nhân số tự nhiên n vào cả tử lẫn mẫu vì như vậy phân số không đổi!).', ['Nhân n vào cả tử số và mẫu số: 3/7 × 2 = 6/14', 'Nhân n vào mẫu số: 3/7 × 2 = 3/14', 'Cộng n vào tử số']],
      ['Phân số Đảo ngược & Quy tắc Phép Chia hai phân số: (a/b) : (c/d)', 'Phân số đảo ngược của c/d là d/c | Muốn chia cho phân số c/d (khác 0), ta lấy phân số thứ nhất NHÂN với phân số đảo ngược (d/c): (a/b) : (c/d) = (a/b) × (d/c)!', 'Nhân & Chia Phân số', '➗ Nhân nghịch đảo (× d/c)', 'Ví dụ: (2/3) : (5/7) = (2/3) × (7/5) = 14/15. Lưu ý: Chỉ đảo ngược phân số THỨ HAI (số chia), giữ nguyên phân số thứ nhất!', ['Đảo ngược cả hai phân số rồi nhân', 'Đảo ngược phân số thứ nhất: (2/3) : (5/7) = (3/2) × (5/7)', 'Phải quy đồng mẫu số mới chia được']],
      ['Chia một Phân số cho một Số tự nhiên khác 0: (a/b) : n', '(a/b) : n = (a/b) : (n/1) = (a/b) × (1/n) = a / (b × n) (Giữ nguyên tử số a, lấy mẫu số b NHÂN với n!)', 'Nhân & Chia Phân số', '➗ (a/b) : n = a / (b×n)', 'Ví dụ: Chia 3/4 cái bánh cho 2 bạn: (3/4) : 2 = 3 / (4 × 2) = 3/8 cái bánh. Còn ngược lại n : (a/b) = n × (b/a) = (n × b)/a!', ['(3/4) : 2 = (3×2)/4 = 6/4', '(3/4) : 2 = 3 / (4:2) = 3/2', 'Không chia được phân số cho số tự nhiên']],
      ['Bài toán Tìm phân số a/b của một số M cho trước', 'Muốn tìm a/b của số M, ta lấy số M NHÂN với phân số a/b: Kết quả = M × (a/b) = (M : b) × a', 'Toán có lời văn Phân số', '🎯 M × (a/b)', 'Ví dụ: Lớp 4A có 35 học sinh, số học sinh giỏi chiếm 3/5 cả lớp → Số học sinh giỏi là 35 × (3/5) = (35 : 5) × 3 = 7 × 3 = 21 học sinh!', ['Lấy 35 chia cho 3/5', 'Lấy 35 trừ đi 3/5', 'Lấy (35 : 3) × 5']],
      ['Tính bằng cách thuận tiện với biểu thức Phân số (Đặt thừa số chung)', 'a/b × c/d + a/b × e/d = a/b × (c/d + e/d) (Áp dụng tính chất phân phối của phép nhân đối với phép cộng)', 'Toán có lời văn Phân số', '⚡ Đặt phân số chung', 'Ví dụ: 5/9 × 2/7 + 5/9 × 5/7 = 5/9 × (2/7 + 5/7) = 5/9 × 7/7 = 5/9 × 1 = 5/9 (tính nhẩm trong 2 giây!).', ['Phải nhân từng tích rồi quy đồng mẫu số 63', '5/9 × 2/7 + 5/9 × 5/7 = 10/18 × 7/7', 'Cộng hai phân số 5/9 lại với nhau']]
    ]
  }
];
