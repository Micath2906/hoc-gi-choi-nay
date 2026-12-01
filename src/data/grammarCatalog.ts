import {
  ClockTimeChallenge,
  GrammarPoint,
  LessonPack,
  PictureSentencePrompt
} from '../types/schema';

/**
 * NGỮ PHÁP TRỌNG TÂM & BÀI TẬP ĐẶT CÂU THEO HÌNH CHUẨN SGK TIẾNG ANH 4 - GLOBAL SUCCESS (20 UNITS)
 */
export const GRADE_4_GRAMMAR_BY_UNIT: Record<string, GrammarPoint[]> = {
  eng_g4_u1: [
    {
      id: 'g4_u1_g1',
      title: '1. Hỏi và trả lời xem bạn đến từ nước nào',
      structure: 'Where are you from? ➜ I’m from + [Tên quốc gia].',
      example_en: 'Where are you from? — I’m from Viet Nam.',
      example_vi: 'Bạn đến từ đâu? — Mình đến từ Việt Nam.',
      note: 'I’m = I am. Sau giới từ "from" là tên quốc gia (Viet Nam, America, Australia, Britain...).'
    },
    {
      id: 'g4_u1_g2',
      title: '2. Hỏi và trả lời xem một người bạn (nam/nữ) đến từ nước nào',
      structure: 'Where’s he / she from? ➜ He’s / She’s from + [Tên quốc gia].',
      example_en: 'Where’s she from? — She’s from Japan.',
      example_vi: 'Cô ấy đến từ đâu? — Cô ấy đến từ Nhật Bản.',
      note: 'Where’s = Where is; He’s = He is; She’s = She is. Dùng cho ngôi thứ ba số ít.'
    },
    {
      id: 'g4_u1_g3',
      title: '3. Miêu tả tính cách của bạn bè',
      structure: 'He’s / She’s + [Tính từ chỉ tính cách (friendly / helpful / clever / kind)].',
      example_en: 'My new friend is friendly and helpful.',
      example_vi: 'Người bạn mới của mình rất thân thiện và hay giúp đỡ mọi người.',
      note: 'Động từ to be (am/is/are) đứng trước tính từ chỉ tính cách.'
    }
  ],

  eng_g4_u2: [
    {
      id: 'g4_u2_g1',
      title: '1. Hỏi và trả lời về thời gian (Bây giờ là mấy giờ?)',
      structure: 'What time is it? ➜ It’s + [Số giờ] + o’clock / [Số giờ] + [Số phút].',
      example_en: 'What time is it? — It’s six fifteen.',
      example_vi: 'Bây giờ là mấy giờ? — Bây giờ là 6 giờ 15 phút.',
      note: 'Giờ chẵn dùng "o’clock" (six o’clock). Giờ lẻ đọc [Số giờ] + [Số phút] (six fifteen = 6:15, seven thirty = 7:30, nine forty-five = 9:45).'
    },
    {
      id: 'g4_u2_g2',
      title: '2. Hỏi và trả lời bạn làm hoạt động hằng ngày vào lúc mấy giờ',
      structure: 'What time do you + [Hoạt động]? ➜ I + [Hoạt động] + at + [Giờ].',
      example_en: 'What time do you get up? — I get up at six o’clock.',
      example_vi: 'Bạn thức dậy lúc mấy giờ? — Mình thức dậy lúc 6 giờ đúng.',
      note: 'Luôn dùng giới từ "AT" đứng trước mốc giờ cụ thể (at six o’clock, at six thirty).'
    }
  ],

  eng_g4_u3: [
    {
      id: 'g4_u3_g1',
      title: '1. Hỏi và trả lời hôm nay là thứ mấy trong tuần',
      structure: 'What day is it today? ➜ It’s + [Tên thứ trong tuần].',
      example_en: 'What day is it today? — It’s Monday.',
      example_vi: 'Hôm nay là thứ mấy? — Hôm nay là thứ Hai.',
      note: 'Các thứ trong tuần luôn viết hoa chữ cái đầu: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.'
    },
    {
      id: 'g4_u3_g2',
      title: '2. Hỏi và trả lời bạn làm gì vào các ngày trong tuần',
      structure: 'What do you do on + [Thứ thêm -s]? ➜ I + [Hoạt động].',
      example_en: 'What do you do on Saturdays? — I do housework and listen to music.',
      example_vi: 'Bạn làm gì vào các ngày thứ Bảy? — Mình làm việc nhà và nghe nhạc.',
      note: 'Dùng giới từ "ON" trước các thứ trong tuần. Khi thêm "-s" vào sau thứ (on Mondays = vào các ngày thứ Hai hàng tuần) chỉ thói quen lặp lại.'
    }
  ],

  eng_g4_u4: [
    {
      id: 'g4_u4_g1',
      title: '1. Hỏi và trả lời sinh nhật của bạn vào tháng mấy',
      structure: 'When’s your birthday? ➜ It’s in + [Tên tháng].',
      example_en: 'When’s your birthday? — It’s in March.',
      example_vi: 'Sinh nhật của bạn vào khi nào? — Sinh nhật mình vào tháng Ba.',
      note: 'When’s = When is. Luôn dùng giới từ "IN" trước tên các tháng trong năm (in January, in April, in July...).'
    },
    {
      id: 'g4_u4_g2',
      title: '2. Hỏi và trả lời bạn muốn ăn hoặc uống gì trong bữa tiệc',
      structure: 'What do you want to eat / drink? ➜ I want some + [Đồ ăn / Đồ uống].',
      example_en: 'What do you want to eat? — I want some chips and some grapes.',
      example_vi: 'Bạn muốn ăn gì? — Mình muốn một ít khoai tây chiên và nho.',
      note: 'Sau "some" là danh từ đếm được số nhiều (some chips, some grapes) hoặc danh từ không đếm được (some jam, some lemonade, some water).'
    }
  ],

  eng_g4_u5: [
    {
      id: 'g4_u5_g1',
      title: '1. Hỏi và trả lời bạn có biết làm việc gì đó không (Động từ khuyết thiếu CAN)',
      structure: 'Can you + [Động từ nguyên thể]? ➜ Yes, I can. / No, I can’t.',
      example_en: 'Can you ride a bike? — Yes, I can.',
      example_vi: 'Bạn có biết đi xe đạp không? — Có, mình biết.',
      note: 'Sau "can" và "can’t (cannot)" động từ luôn ở dạng nguyên thể không chia (ride, swim, cook, draw).'
    },
    {
      id: 'g4_u5_g2',
      title: '2. Hỏi năng lực của người khác (He / She) và nối câu với BUT',
      structure: 'Can he / she + [V]? ➜ Yes, he/she can. / No, he/she can’t, but he/she can + [V2].',
      example_en: 'Can he play the piano? — No, he can’t, but he can play the guitar.',
      example_vi: 'Cậu ấy có biết đánh đàn pi-a-nô không? — Không, nhưng cậu ấy biết chơi đàn ghi-ta.',
      note: 'Chơi nhạc cụ luôn có mạo từ "the" (play the piano, play the guitar). Chơi thể thao không có "the" (play football, play badminton).'
    }
  ],

  eng_g4_u6: [
    {
      id: 'g4_u6_g1',
      title: '1. Hỏi và trả lời trường học của bạn nằm ở đâu',
      structure: 'Where’s your school? ➜ It’s in the + [mountains / village / city / town].',
      example_en: 'Where’s your school? — It’s in the mountains.',
      example_vi: 'Trường của bạn nằm ở đâu? — Trường mình nằm ở vùng núi.',
      note: 'Cụm giới từ chỉ vị trí vùng miền: in the mountains, in the village, in the city, in the town.'
    },
    {
      id: 'g4_u6_g2',
      title: '2. Hỏi và trả lời có bao nhiêu phòng / khu vực ở trường (How many...?)',
      structure: 'How many + [Danh từ số nhiều] + are there at your school? ➜ There is one. / There are + [Số lượng ≥ 2].',
      example_en: 'How many playgrounds are there at your school? — There is one.',
      example_vi: 'Có bao nhiêu sân chơi ở trường bạn? — Có một sân chơi.',
      note: 'Sau "How many" luôn là danh từ đếm được số nhiều (playgrounds, gardens, buildings, computer rooms). Số lượng = 1 dùng "There is one"; từ 2 trở lên dùng "There are...".'
    }
  ],

  eng_g4_u7: [
    {
      id: 'g4_u7_g1',
      title: '1. Hỏi và trả lời hôm nay bạn có những môn học nào',
      structure: 'What subjects do you have today? ➜ I have + [Tên các môn học].',
      example_en: 'What subjects do you have today? — I have Vietnamese, Maths and English.',
      example_vi: 'Hôm nay bạn có những môn học gì? — Mình có môn Tiếng Việt, Toán và Tiếng Anh.',
      note: 'Khi liệt kê nhiều môn học, dùng dấu phẩy "," giữa các môn và dùng "and" trước môn cuối cùng.'
    },
    {
      id: 'g4_u7_g2',
      title: '2. Hỏi và trả lời khi nào bạn có một môn học cụ thể',
      structure: 'When do you have + [Tên môn học]? ➜ I have it on + [Các thứ trong tuần].',
      example_en: 'When do you have Science? — I have it on Tuesdays and Fridays.',
      example_vi: 'Khi nào bạn có môn Khoa học? — Mình học môn đó vào các ngày thứ Ba và thứ Sáu.',
      note: 'Đại từ "it" thay thế cho môn học vừa hỏi ở câu trên.'
    }
  ],

  eng_g4_u8: [
    {
      id: 'g4_u8_g1',
      title: '1. Hỏi và trả lời môn học yêu thích nhất của bạn là gì',
      structure: 'What’s your favourite subject? ➜ It’s + [Tên môn học].',
      example_en: 'What’s your favourite subject? — It’s IT.',
      example_vi: 'Môn học yêu thích của bạn là gì? — Đó là môn Tin học.',
      note: 'Có thể trả lời thêm "I like + [Môn học]".'
    },
    {
      id: 'g4_u8_g2',
      title: '2. Hỏi lý do tại sao bạn thích môn học đó (Why...? ➜ Because...)',
      structure: 'Why do you like + [Môn học]? ➜ Because I want to be a / an + [Nghề nghiệp tương lai].',
      example_en: 'Why do you like English? — Because I want to be an English teacher.',
      example_vi: 'Tại sao bạn thích môn Tiếng Anh? — Bởi vì mình muốn trở thành giáo viên Tiếng Anh.',
      note: 'Dùng mạo từ "an" trước nghề nghiệp bắt đầu bằng nguyên âm (an English teacher, an IT teacher) và "a" trước phụ âm (a painter, a singer, a maths teacher).'
    }
  ],

  eng_g4_u9: [
    {
      id: 'g4_u9_g1',
      title: '1. Hỏi xác nhận Ngày hội Thể thao có diễn ra vào một tháng nào đó không',
      structure: 'Is your sports day in + [Tên tháng]? ➜ Yes, it is. / No, it isn’t. It’s in + [Tháng đúng].',
      example_en: 'Is your sports day in October? — No, it isn’t. It’s in November.',
      example_vi: 'Ngày hội thể thao của trường bạn vào tháng 10 phải không? — Không phải. Nó diễn ra vào tháng 11.',
      note: 'Câu hỏi Yes/No bắt đầu bằng "Is...". Nếu trả lời No, ta nói thêm tháng chính xác bằng "It’s in...".'
    },
    {
      id: 'g4_u9_g2',
      title: '2. Hỏi Ngày hội Thể thao diễn ra khi nào',
      structure: 'When’s your sports day? ➜ It’s in + [Tên tháng (September / October / November / December)].',
      example_en: 'When’s your sports day? — It’s in December.',
      example_vi: 'Khi nào là ngày hội thể thao của trường bạn? — Vào tháng Mười hai.',
      note: 'Ôn tập trọn bộ 12 tháng trong năm từ January đến December.'
    }
  ],

  eng_g4_u10: [
    {
      id: 'g4_u10_g1',
      title: '1. Câu hỏi Yes/No ở thì Quá khứ đơn với WERE (Bạn đã ở... phải không?)',
      structure: 'Were you + [in / on / at + Địa điểm] + last weekend / yesterday? ➜ Yes, I was. / No, I wasn’t.',
      example_en: 'Were you on the beach last weekend? — Yes, I was.',
      example_vi: 'Cuối tuần trước bạn đã ở bãi biển phải không? — Đúng vậy.',
      note: 'Chú ý cụm giới từ cố định: ON the beach, AT the campsite, AT the zoo, IN the countryside, IN + [Tên thành phố].'
    },
    {
      id: 'g4_u10_g2',
      title: '2. Hỏi bạn đã ở đâu vào kỳ nghỉ hè năm ngoái (Thì Quá khứ đơn)',
      structure: 'Where were you last summer? ➜ I was + [Địa điểm]. / We were + [Địa điểm].',
      example_en: 'Where were you last summer? — I was in Tokyo.',
      example_vi: 'Mùa hè năm ngoái bạn đã ở đâu? — Mình đã ở thủ đô Tô-ky-ô.',
      note: 'Quá khứ của "am/is" là "was" (I/He/She/It was); quá khứ của "are" là "were" (You/We/They were).'
    }
  ],

  eng_g4_u11: [
    {
      id: 'g4_u11_g1',
      title: '1. Hỏi và trả lời địa chỉ nơi bạn sinh sống (live in vs. live at)',
      structure: 'Where do you live? ➜ I live in + [Tên đường] / I live at + [Số nhà + Tên đường].',
      example_en: 'Where do you live? — I live at 81 Tran Hung Dao Street.',
      example_vi: 'Bạn sống ở đâu? — Mình sống tại số 81 đường Trần Hưng Đạo.',
      note: 'Quy tắc: Chỉ có tên đường/phố/làng dùng "live IN" (in Quang Trung Road); có SỐ NHÀ cụ thể đứng đầu dùng "live AT" (at 25 Quang Trung Road).'
    },
    {
      id: 'g4_u11_g2',
      title: '2. Hỏi và miêu tả đặc điểm đường phố, nơi ở như thế nào',
      structure: 'What’s the + [Nơi chốn] + like? ➜ It’s + a/an + [Tính từ (busy / quiet / noisy / big)] + [Danh từ].',
      example_en: 'What’s the street like? — It’s a busy street.',
      example_vi: 'Con phố đó như thế nào? — Đó là một con phố nhộn nhịp.',
      note: 'Cấu trúc "What’s ... like?" dùng để hỏi tính chất, đặc điểm của sự vật/nơi chốn.'
    }
  ],

  eng_g4_u12: [
    {
      id: 'g4_u12_g1',
      title: '1. Hỏi và trả lời nghề nghiệp của bố/mẹ/anh/chị (Ngôi thứ 3 số ít)',
      structure: 'What does he / she do? ➜ He’s / She’s + a / an + [Tên nghề nghiệp].',
      example_en: 'What does your mother do? — She’s a nurse.',
      example_vi: 'Mẹ của bạn làm nghề gì? — Mẹ mình là một y tá.',
      note: 'Dùng trợ động từ "does" cho chủ ngữ số ít (he, she, your father, your sister). Chú ý: an actor, an office worker.'
    },
    {
      id: 'g4_u12_g2',
      title: '2. Hỏi và trả lời nơi làm việc của từng nghề nghiệp',
      structure: 'Where does he / she work? ➜ He / She works + [in / on / at + Nơi làm việc].',
      example_en: 'Where does a farmer work? — He works on a farm.',
      example_vi: 'Người nông dân làm việc ở đâu? — Ông ấy làm việc trên nông trại.',
      note: 'Động từ "work" thêm "-s" thành "works". Giới từ đi kèm: ON a farm, IN a hospital, IN a factory, IN an office, AT a nursing home, AT a school.'
    }
  ],

  eng_g4_u13: [
    {
      id: 'g4_u13_g1',
      title: '1. Miêu tả ngoại hình vóc dáng với động từ TO BE (He’s / She’s...)',
      structure: 'What does he / she look like? ➜ He’s / She’s + [Tính từ chỉ vóc dáng (tall / short / slim / big)].',
      example_en: 'What does your brother look like? — He’s tall and slim.',
      example_vi: 'Anh trai bạn trông như thế nào? — Anh ấy cao và mảnh mai.',
      note: 'Với các tính từ chỉ dáng người (tall, short, slim, big), ta dùng động từ TO BE (He is / She is).'
    },
    {
      id: 'g4_u13_g2',
      title: '2. Miêu tả khuôn mặt, mái tóc, đôi mắt với động từ HAS (He / She has...)',
      structure: 'What does he / she look like? ➜ He / She has + [Đặc điểm tóc / khuôn mặt / mắt].',
      example_en: 'What does your sister look like? — She has long hair and big eyes.',
      example_vi: 'Chị gái bạn trông như thế nào? — Chị ấy có mái tóc dài và đôi mắt to.',
      note: 'Với cụm danh từ chỉ bộ phận cơ thể (long hair, short hair, curly hair, a round face, big eyes), ta dùng "HAS" (ngôi He/She) hoặc "HAVE" (ngôi I/You/We/They).'
    }
  ],

  eng_g4_u14: [
    {
      id: 'g4_u14_g1',
      title: '1. Hỏi và trả lời bạn thực hiện hoạt động vào buổi nào trong ngày',
      structure: 'When do you + [Hoạt động]? ➜ I + [Hoạt động] + in the morning / in the afternoon / in the evening / at noon.',
      example_en: 'When do you watch TV? — I watch TV in the evening.',
      example_vi: 'Bạn xem ti-vi vào lúc nào? — Mình xem ti-vi vào buổi tối.',
      note: 'Dùng "IN THE" cho 3 buổi: in the morning, in the afternoon, in the evening. Riêng buổi trưa dùng "AT noon" (và ban đêm là "AT night").'
    },
    {
      id: 'g4_u14_g2',
      title: '2. Hỏi và trả lời bạn làm công việc nhà gì vào từng buổi',
      structure: 'What do you do in the + [Buổi]? ➜ I + [Công việc nhà (clean the floor / wash the clothes / wash the dishes...)].',
      example_en: 'What do you do in the afternoon? — I clean the floor and help with the cooking.',
      example_vi: 'Bạn làm gì vào buổi chiều? — Mình lau nhà và phụ giúp nấu ăn.',
      note: 'Các cụm từ chỉ việc nhà thường có mạo từ "the": clean the floor, wash the clothes, wash the dishes, help with the cooking.'
    }
  ],

  eng_g4_u15: [
    {
      id: 'g4_u15_g1',
      title: '1. Hỏi người thân đi đâu vào ngày cuối tuần (Hiện tại đơn ngôi He / She)',
      structure: 'Where does he / she go on + [Thứ cuối tuần]? ➜ He / She goes to the + [Địa điểm].',
      example_en: 'Where does your father go on Saturdays? — He goes to the sports centre.',
      example_vi: 'Bố của bạn đi đâu vào các ngày thứ Bảy? — Bố mình đi đến trung tâm thể thao.',
      note: 'Trong câu hỏi có trợ động từ "does" thì động từ "go" giữ nguyên; trong câu trả lời khẳng định ngôi He/She thì "go" chia thành "goes"!'
    },
    {
      id: 'g4_u15_g2',
      title: '2. Hỏi người thân làm hoạt động gì vào ngày cuối tuần',
      structure: 'What does he / she do on + [Thứ cuối tuần]? ➜ He / She + [Động từ chia -s/-es (does yoga / plays tennis / watches films...)].',
      example_en: 'What does your mother do on Sundays? — She does yoga and cooks meals.',
      example_vi: 'Mẹ bạn làm gì vào các ngày Chủ nhật? — Mẹ mình tập yoga và nấu các bữa ăn.',
      note: 'Quy tắc thêm -s/-es cho chủ ngữ He/She: do -> does, go -> goes, watch -> watches, play -> plays, cook -> cooks.'
    }
  ],

  eng_g4_u16: [
    {
      id: 'g4_u16_g1',
      title: '1. Hỏi thời tiết trong quá khứ (hôm qua / cuối tuần trước) như thế nào',
      structure: 'What was the weather like + [last weekend / yesterday]? ➜ It was + [Tính từ thời tiết (sunny / rainy / windy / cloudy)].',
      example_en: 'What was the weather like last weekend? — It was sunny and warm.',
      example_vi: 'Thời tiết cuối tuần trước như thế nào? — Trời nắng đẹp và ấm áp.',
      note: 'Hỏi thời tiết quá khứ dùng "was"; hỏi thời tiết hôm nay dùng "is" (What’s the weather like today? — It’s sunny).'
    },
    {
      id: 'g4_u16_g2',
      title: '2. Rủ bạn cùng đi đến một địa điểm nào đó và cách đáp lại',
      structure: 'Do you want to go to the + [Địa điểm]? ➜ Great! Let’s go. / Sorry, I can’t.',
      example_en: 'Do you want to go to the water park? — Great! Let’s go.',
      example_vi: 'Bạn có muốn đi công viên nước không? — Tuyệt quá! Chúng mình cùng đi nào.',
      note: 'Đồng ý lời rủ: "Great! Let’s go." (Tuyệt! Đi thôi). Từ chối lịch sự: "Sorry, I can’t." (Xin lỗi, mình không đi được).'
    }
  ],

  eng_g4_u17: [
    {
      id: 'g4_u17_g1',
      title: '1. Hỏi và trả lời ý nghĩa của biển báo giao thông',
      structure: 'What does it say? ➜ It says ‘[Nội dung biển báo: stop / turn left / turn right / go straight]’.',
      example_en: 'What does that sign say? — It says ‘turn left’.',
      example_vi: 'Biển báo kia nói gì vậy? — Biển báo chỉ dẫn "rẽ trái".',
      note: 'Chủ ngữ "it / that sign" là ngôi thứ 3 số ít nên động từ "say" thêm "-s" thành "It says...".'
    },
    {
      id: 'g4_u17_g2',
      title: '2. Hỏi và chỉ đường đi đến một địa điểm trong thành phố',
      structure: 'How can I get to the + [Địa điểm]? ➜ [Go straight / Turn left / Turn right / Turn round].',
      example_en: 'How can I get to the bookshop? — Go straight and turn right.',
      example_vi: 'Làm thế nào để mình đi đến hiệu sách? — Hãy đi thẳng rồi rẽ phải.',
      note: 'Khi chỉ đường, ta dùng câu mệnh lệnh bắt đầu trực tiếp bằng động từ nguyên thể (Go straight, Turn left, Turn right).'
    }
  ],

  eng_g4_u18: [
    {
      id: 'g4_u18_g1',
      title: '1. Hỏi và trả lời vị trí của cửa hàng trong trung tâm thương mại',
      structure: 'Where’s the + [Cửa hàng]? ➜ It’s + [near / opposite / behind / between A and B].',
      example_en: 'Where’s the bakery? — It’s between the bookshop and the gift shop.',
      example_vi: 'Tiệm bánh ở đâu? — Nó nằm ở giữa hiệu sách và cửa hàng quà tặng.',
      note: 'Giới từ "between" luôn đi kèm liên từ "and" nối 2 địa điểm: between [Địa điểm 1] and [Địa điểm 2].'
    },
    {
      id: 'g4_u18_g2',
      title: '2. Hỏi và trả lời giá tiền của một món đồ',
      structure: 'How much is the + [Món đồ số ít]? ➜ It’s + [Số tiền] + thousand dong.',
      example_en: 'How much is the T-shirt? — It’s sixty thousand dong.',
      example_vi: 'Chiếc áo phông này giá bao nhiêu tiền? — Nó có giá 60 nghìn đồng (60.000đ).',
      note: 'Dùng "How much is...?" để hỏi giá tiền của danh từ số ít.'
    }
  ],

  eng_g4_u19: [
    {
      id: 'g4_u19_g1',
      title: '1. Hỏi và trả lời tên các loài động vật ở sở thú (Số nhiều)',
      structure: 'What are these animals? ➜ They’re + [Tên loài vật số nhiều (giraffes / hippos / lions / peacocks)].',
      example_en: 'What are these animals? — They’re giraffes.',
      example_vi: 'Những con vật này là con gì vậy? — Chúng là những chú hươu cao cổ.',
      note: 'They’re = They are. Danh từ chỉ con vật ở dạng số nhiều thêm "-s".'
    },
    {
      id: 'g4_u19_g2',
      title: '2. Hỏi lý do yêu thích loài vật kèm Trạng từ chỉ cách thức (Động từ + Trạng từ -ly)',
      structure: 'Why do you like + [Loài vật số nhiều]? ➜ Because they + [Động từ + Trạng từ (dance beautifully / run quickly / roar loudly / sing merrily)].',
      example_en: 'Why do you like peacocks? — Because they dance beautifully.',
      example_vi: 'Tại sao bạn thích chim công? — Bởi vì chúng múa rất đẹp.',
      note: 'Trạng từ chỉ cách thức đứng sau động từ thường để bổ nghĩa cho hành động: beautiful -> beautifully, quick -> quickly, loud -> loudly, merry -> merrily.'
    }
  ],

  eng_g4_u20: [
    {
      id: 'g4_u20_g1',
      title: '1. Hỏi một bạn đang làm gì tại trại hè (Thì Hiện tại tiếp diễn — Ngôi He / She)',
      structure: 'What’s he / she doing? ➜ He’s / She’s + [V-ing (putting up a tent / building a campfire / taking a photo...)].',
      example_en: 'What’s he doing? — He’s building a campfire.',
      example_vi: 'Cậu ấy đang làm gì vậy? — Cậu ấy đang đốt lửa trại.',
      note: 'Thì Hiện tại tiếp diễn (am/is/are + V-ing) diễn tả hành động đang xảy ra ngay lúc nói. Chú ý: take -> taking (bỏ e), put -> putting (gấp đôi t), dance -> dancing (bỏ e).'
    },
    {
      id: 'g4_u20_g2',
      title: '2. Hỏi một nhóm bạn đang làm gì (Thì Hiện tại tiếp diễn — Ngôi They)',
      structure: 'What are they doing? ➜ They’re + [V-ing (playing tug of war / singing songs / dancing around the campfire...)].',
      example_en: 'What are they doing? — They’re playing tug of war.',
      example_vi: 'Họ đang làm gì vậy? — Họ đang chơi kéo co.',
      note: 'Chủ ngữ số nhiều (They / The children) đi với "are + V-ing".'
    }
  ]
};

/**
 * BỘ CÂU HỎI XOAY KIM ĐỒNG HỒ (DÀNH RIÊNG CHO BÀI HỌC THỜI GIAN - UNIT 2 & CÁC BÀI GIỜ GIẤC)
 */
export const DEFAULT_CLOCK_TIME_CHALLENGES: ClockTimeChallenge[] = [
  {
    id: 'clk_1',
    hour: 6,
    minute: 0,
    time_words_en: "It's six o'clock.",
    activity_en: "I get up at six o'clock.",
    meaning_vi: '6 giờ đúng (6:00) — Mình thức dậy lúc 6 giờ đúng.',
    badge: '⏰'
  },
  {
    id: 'clk_2',
    hour: 6,
    minute: 15,
    time_words_en: "It's six fifteen.",
    activity_en: 'I brush my teeth and wash my face at six fifteen.',
    meaning_vi: '6 giờ 15 phút (6:15) — Mình đánh răng và rửa mặt lúc 6 giờ 15.',
    badge: '🪥'
  },
  {
    id: 'clk_3',
    hour: 6,
    minute: 30,
    time_words_en: "It's six thirty.",
    activity_en: 'I have breakfast at six thirty.',
    meaning_vi: '6 giờ 30 phút / 6 giờ rưỡi (6:30) — Mình ăn sáng lúc 6 giờ 30.',
    badge: '🍳'
  },
  {
    id: 'clk_4',
    hour: 6,
    minute: 45,
    time_words_en: "It's six forty-five.",
    activity_en: 'I go to school at six forty-five.',
    meaning_vi: '6 giờ 45 phút (6:45) — Mình đi học lúc 6 giờ 45.',
    badge: '🎒'
  },
  {
    id: 'clk_5',
    hour: 11,
    minute: 30,
    time_words_en: "It's eleven thirty.",
    activity_en: 'I have lunch at school at eleven thirty.',
    meaning_vi: '11 giờ 30 phút (11:30) — Mình ăn trưa ở trường lúc 11 giờ 30.',
    badge: '🍱'
  },
  {
    id: 'clk_6',
    hour: 4,
    minute: 15,
    time_words_en: "It's four fifteen.",
    activity_en: 'I go home and play sports at four fifteen.',
    meaning_vi: '4 giờ 15 phút chiều (4:15) — Mình về nhà và chơi thể thao lúc 4 giờ 15.',
    badge: '⚽'
  },
  {
    id: 'clk_7',
    hour: 7,
    minute: 0,
    time_words_en: "It's seven o'clock.",
    activity_en: "My family has dinner at seven o'clock.",
    meaning_vi: '7 giờ đúng (7:00) — Gia đình mình ăn tối lúc 7 giờ.',
    badge: '🍲'
  },
  {
    id: 'clk_8',
    hour: 8,
    minute: 30,
    time_words_en: "It's eight thirty.",
    activity_en: 'I do my homework at eight thirty.',
    meaning_vi: '8 giờ 30 phút tối (8:30) — Mình làm bài tập về nhà lúc 8 giờ 30.',
    badge: '📝'
  },
  {
    id: 'clk_9',
    hour: 9,
    minute: 45,
    time_words_en: "It's nine forty-five.",
    activity_en: 'I go to bed at nine forty-five.',
    meaning_vi: '9 giờ 45 phút tối (9:45) — Mình đi ngủ lúc 9 giờ 45.',
    badge: '🛌'
  }
];

/**
 * Kiểm tra bài học hiện tại có phải là Bài học về Thời gian / Đồng hồ hay không.
 * Trò chơi "Xoay Kim Đồng Hồ" CHỈ áp dụng cho bài học thời gian theo đúng yêu cầu của người dùng.
 */
export function isTimeLessonPack(pack: LessonPack): boolean {
  if (pack.meta.is_time_lesson === true) return true;
  if (pack.clock_challenges && pack.clock_challenges.length > 0) return true;
  if (pack.lesson_id === 'eng_g4_u2') return true;

  const titleLower = (pack.meta.unit_or_topic || '').toLowerCase();
  const timeTitleKeywords = [
    'time and daily routines',
    'what time',
    'telling the time',
    'giờ và phút',
    'xem đồng hồ',
    'thời gian'
  ];
  if (timeTitleKeywords.some((kw) => titleLower.includes(kw))) {
    return true;
  }

  // Also detect if at least 2 items in the pack are clock-time expressions
  const clockItemCount = pack.items.filter((it) => {
    const p = it.primary_label.toLowerCase();
    const s = it.secondary_label.toLowerCase();
    return (
      p.includes("o'clock") ||
      p.includes('o’clock') ||
      p.includes('fifteen') ||
      p.includes('thirty') ||
      p.includes('forty-five') ||
      s.includes('giờ ') ||
      s.includes('đồng hồ')
    );
  }).length;

  return clockItemCount >= 2;
}

/**
 * Trả về danh sách Ngữ pháp / Trọng tâm kiến thức chuẩn SGK của bài học.
 * Nếu bài học có sẵn grammar_points hoặc nằm trong GRADE_4_GRAMMAR_BY_UNIT thì dùng trực tiếp;
 * nếu không, tự động tổng hợp từ train_tracks và items của bài học.
 */
export function getGrammarPointsForPack(pack: LessonPack): GrammarPoint[] {
  if (pack.grammar_points && pack.grammar_points.length > 0) {
    return pack.grammar_points;
  }
  const preset = GRADE_4_GRAMMAR_BY_UNIT[pack.lesson_id];
  if (preset && preset.length > 0) {
    return preset;
  }

  const points: GrammarPoint[] = [];

  // Derive from train_tracks first
  if (pack.train_tracks && pack.train_tracks.length > 0) {
    pack.train_tracks.forEach((tr, idx) => {
      const fullChain = `${tr.locomotive.value} ${tr.carriages.map((c) => c.correct).join(' ')}`;
      const slots = [tr.locomotive.slot, ...tr.carriages.map((c) => c.slot)].join(' ➜ ');
      const notes = tr.carriages
        .map((c) => c.wrong_feedback)
        .filter(Boolean)
        .join(' ');
      points.push({
        id: `${pack.lesson_id}_gp_tr_${idx + 1}`,
        title: `${idx + 1}. Cấu trúc trọng tâm: ${tr.goal_hint}`,
        structure: slots,
        example_en: fullChain,
        example_vi: tr.goal_hint,
        note: notes || 'Lắp đúng thứ tự các thành phần theo cấu trúc sách giáo khoa.'
      });
    });
  }

  // Extract additional sentence patterns from items' detail_hint quotes
  const buckets = Array.from(new Set(pack.items.map((i) => i.jar_bucket)));
  buckets.slice(0, 3).forEach((bucket, bIdx) => {
    const sampleItems = pack.items.filter((i) => i.jar_bucket === bucket).slice(0, 3);
    if (sampleItems.length === 0) return;

    const firstItem = sampleItems[0];
    const quotedMatch = firstItem.detail_hint.match(/"([^"]+)"/);
    const exampleSentence = quotedMatch
      ? quotedMatch[1]
      : `${firstItem.primary_label} — ${firstItem.secondary_label}`;

    points.push({
      id: `${pack.lesson_id}_gp_bk_${bIdx + 1}`,
      title: `${points.length + 1}. Nhóm kiến thức & Mẫu câu: ${bucket}`,
      structure: sampleItems.map((it) => it.primary_label).join(' • '),
      example_en: exampleSentence,
      example_vi: firstItem.secondary_label,
      note: firstItem.detail_hint
    });
  });

  return points;
}

/**
 * Tạo danh sách thử thách "Đặt Câu Theo Hình" (Picture Sentence Builder) cho bài học.
 * Đảm bảo gợi ý tiếng Việt & hình ảnh minh họa rõ ràng, tuyệt đối KHÔNG lộ đáp án câu tiếng Anh!
 */
export function getPictureSentencesForPack(pack: LessonPack): PictureSentencePrompt[] {
  if (pack.sentence_builders && pack.sentence_builders.length > 0) {
    return pack.sentence_builders;
  }

  const results: PictureSentencePrompt[] = [];
  const grammarList = getGrammarPointsForPack(pack);

  // 1. Extract real textbook sentences from items that have quoted examples in detail_hint
  pack.items.forEach((item, idx) => {
    const quotedMatch = item.detail_hint.match(/"([^"]+)"/);
    if (quotedMatch) {
      const rawSentence = quotedMatch[1].trim();
      const words = rawSentence.split(/\s+/).filter(Boolean);
      if (words.length >= 3 && words.length <= 12) {
        const afterQuote = item.detail_hint
          .replace(/"[^"]+"/, '')
          .replace(/^[\s—\-:]+/, '')
          .trim();

        const distractors = item.pop_distractors
          .slice(0, 3)
          .map((d) => d.trim().split(/\s+/)[0])
          .filter((w) => w && !words.some((tw) => tw.toLowerCase() === w.toLowerCase()));

        while (distractors.length < 3) {
          const fallbackPool = ['are', 'is', 'on', 'at', 'in', 'to', 'can', 'does'];
          const candidate = fallbackPool[(idx + distractors.length) % fallbackPool.length];
          if (!words.some((tw) => tw.toLowerCase() === candidate) && !distractors.includes(candidate)) {
            distractors.push(candidate);
          } else {
            distractors.push(`not`);
            break;
          }
        }

        const matchedGrammar =
          grammarList.find((gp) =>
            gp.example_en.toLowerCase().includes(item.primary_label.toLowerCase())
          ) ||
          grammarList[idx % Math.max(1, grammarList.length)];

        results.push({
          id: `${pack.lesson_id}_ps_item_${idx}`,
          badge: item.visual.fallback_emoji_or_badge || '🖼️',
          scene_prompt_vi: `Đặt câu với "${item.secondary_label}"`,
          grammar_tag: matchedGrammar?.structure || item.jar_bucket,
          target_sentence: rawSentence,
          distractor_words: distractors.slice(0, 3),
          explanation_vi: `${rawSentence} — ${item.secondary_label}. ${afterQuote}`
        });
      }
    }
  });

  // 2. Also include sentences from train_tracks
  if (pack.train_tracks && pack.train_tracks.length > 0) {
    pack.train_tracks.forEach((tr, tIdx) => {
      const fullSentence = `${tr.locomotive.value} ${tr.carriages.map((c) => c.correct).join(' ')}`.trim();
      if (!results.some((r) => r.target_sentence.toLowerCase() === fullSentence.toLowerCase())) {
        const distractors: string[] = [];
        tr.carriages.forEach((c) => {
          c.options.forEach((opt) => {
            if (opt !== c.correct && distractors.length < 3) {
              distractors.push(opt);
            }
          });
        });

        results.push({
          id: `${pack.lesson_id}_ps_tr_${tIdx}`,
          badge: pack.items[tIdx % pack.items.length]?.visual.fallback_emoji_or_badge || '🚂',
          scene_prompt_vi: tr.goal_hint,
          grammar_tag: [tr.locomotive.slot, ...tr.carriages.map((c) => c.slot)].join(' + '),
          target_sentence: fullSentence,
          distractor_words: distractors.slice(0, 3),
          explanation_vi: tr.carriages.map((c) => c.wrong_feedback).join(' ')
        });
      }
    });
  }

  // 3. Fallback if an item pack had no quoted sentences (e.g. Science/Math formula items)
  if (results.length < 4) {
    pack.items.slice(0, 6).forEach((item, idx) => {
      const target = `${item.primary_label}`;
      if (!results.some((r) => r.target_sentence === target)) {
        results.push({
          id: `${pack.lesson_id}_ps_fb_${idx}`,
          badge: item.visual.fallback_emoji_or_badge || '📘',
          scene_prompt_vi: `Ghép đúng biểu thức / khái niệm cho: "${item.secondary_label}"`,
          grammar_tag: item.jar_bucket,
          target_sentence: target,
          distractor_words: item.pop_distractors.slice(0, 3),
          explanation_vi: item.detail_hint
        });
      }
    });
  }

  return results;
}

export function getClockChallengesForPack(pack: LessonPack): ClockTimeChallenge[] {
  if (pack.clock_challenges && pack.clock_challenges.length > 0) {
    return pack.clock_challenges;
  }
  return DEFAULT_CLOCK_TIME_CHALLENGES;
}
