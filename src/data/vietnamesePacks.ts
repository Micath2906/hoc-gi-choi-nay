import { CompactItemSeed } from './grade4Packs';

export interface VietnameseUnitSeed {
  id: string;
  subject: 'vietnamese';
  gradeNum: number;
  unitName: string;
  description: string;
  items: CompactItemSeed[];
}

/**
 * TIẾNG VIỆT (LỚP 1–5) & NGỮ VĂN (LỚP 6–9)
 * Bộ sách: Kết nối tri thức với cuộc sống
 */
export const VIETNAMESE_AND_LITERATURE_UNITS: VietnameseUnitSeed[] = [
  // --- LỚP 1: TIẾNG VIỆT 1 ---
  {
    id: 'vie_g1_u1',
    subject: 'vietnamese',
    gradeNum: 1,
    unitName: 'Bài 1: Âm, Vần & Thanh điệu Tiếng Việt',
    description: 'Nhận biết 6 thanh điệu, nguyên âm, phụ âm đầu và ghép tiếng cơ bản (Tiếng Việt 1 - Kết nối tri thức).',
    items: [
      ['Thanh sắc (´)', 'Dấu sắc đặt trên âm chính, đọc giọng đi lên cao (ví dụ: cá, lá, bé)', 'Thanh điệu', '✏️ Dấu sắc', '"Con cá" — Thanh sắc đọc cao giọng, đặt trên chữ a.', ['Thanh huyền (`)', 'Thanh hỏi (ˀ)', 'Thanh nặng (.)']],
      ['Thanh huyền (`)', 'Dấu huyền đặt trên âm chính, đọc giọng trầm xuống (ví dụ: bà, gà, nhà)', 'Thanh điệu', '✏️ Dấu huyền', '"Bà ngoại" — Thanh huyền đọc nhẹ và trầm xuống.', ['Thanh sắc (´)', 'Thanh ngã (~)', 'Thanh ngang']],
      ['Thanh hỏi (ˀ)', 'Dấu hỏi đặt trên âm chính (ví dụ: thỏ, cỏ, mỏ)', 'Thanh điệu', '✏️ Dấu hỏi', '"Con thỏ" — Thanh hỏi đọc uốn giọng nhẹ.', ['Thanh ngã (~)', 'Thanh nặng (.)', 'Thanh sắc (´)']],
      ['Thanh ngã (~)', 'Dấu ngã hình làn sóng (ví dụ: ngã, vẽ, sữa)', 'Thanh điệu', '✏️ Dấu ngã', '"Hộp sữa" — Thanh ngã đọc nhấn mạnh và lên cao.', ['Thanh hỏi (ˀ)', 'Thanh huyền (`)', 'Thanh sắc (´)']],
      ['Thanh nặng (.)', 'Dấu nặng là dấu chấm đặt dưới âm chính (ví dụ: mẹ, chọ, nụ)', 'Thanh điệu', '✏️ Dấu nặng', '"Mẹ hiền" — Thanh nặng đặt ở phía dưới chữ cái.', ['Thanh sắc (´)', 'Thanh huyền (`)', 'Thanh hỏi (ˀ)']],
      ['Quy tắc chính tả c / k', 'k đứng trước e, ê, i (kẻ, kê, kì); c đứng trước a, o, ô, ơ, u, ư', 'Chính tả', '📖 c / k', 'Mẹ đi chợ mua cá (c) và kẻ vở (k).', ['k đứng trước a, o, u', 'c đứng trước e, ê, i', 'c và k dùng giống nhau']]
    ]
  },

  // --- LỚP 2: TIẾNG VIỆT 2 ---
  {
    id: 'vie_g2_u1',
    subject: 'vietnamese',
    gradeNum: 2,
    unitName: 'Bài 1: Từ chỉ Sự vật, Hoạt động, Đặc điểm & Kiểu câu Ai là gì?',
    description: 'Phân biệt 3 nhóm từ loại cơ bản và mẫu câu giới thiệu Ai là gì? / Ai làm gì? (Tiếng Việt 2).',
    items: [
      ['Từ chỉ sự vật', 'Từ gọi tên người, đồ vật, con vật, cây cối (VD: cô giáo, quyển vở, con mèo, hoa hồng)', 'Từ loại cơ bản', '🎒 Sự vật', '"Quyển vở mới" — Gọi tên đồ vật xung quanh em.', ['Từ chỉ hoạt động', 'Từ chỉ đặc điểm', 'Từ nối']],
      ['Từ chỉ hoạt động', 'Từ chỉ việc làm, cử động của người hoặc vật (VD: chạy, đọc sách, viết bài, bay)', 'Từ loại cơ bản', '🏃 Hoạt động', '"Em đang đọc sách" — Chỉ hành động đang làm.', ['Từ chỉ sự vật', 'Từ chỉ đặc điểm', 'Từ chỉ số lượng']],
      ['Từ chỉ đặc điểm', 'Từ chỉ màu sắc, hình dáng, kích thước, tính nết (VD: xanh biếc, cao lớn, chăm chỉ)', 'Từ loại cơ bản', '🎨 Đặc điểm', '"Bông hoa đỏ thắm" — Chỉ màu sắc, vẻ đẹp.', ['Từ chỉ sự vật', 'Từ chỉ hoạt động', 'Đại từ']],
      ['Câu kiểu: Ai là gì?', 'Dùng để giới thiệu hoặc nhận định (VD: Em là học sinh lớp Hai.)', 'Kiểu câu', '💬 Ai là gì?', 'Bộ phận thứ hai trả lời cho câu hỏi "là gì?" (là học sinh).', ['Ai làm gì?', 'Ai thế nào?', 'Câu cảm thán']],
      ['Câu kiểu: Ai làm gì?', 'Dùng để kể về hoạt động của người/vật (VD: Các bạn đang tưới cây.)', 'Kiểu câu', '💬 Ai làm gì?', 'Bộ phận thứ hai trả lời cho câu hỏi "làm gì?" (đang tưới cây).', ['Ai là gì?', 'Ai thế nào?', 'Câu hỏi']],
      ['Câu kiểu: Ai thế nào?', 'Dùng để miêu tả đặc điểm, trạng thái (VD: Bầu trời hôm nay thật trong xanh.)', 'Kiểu câu', '💬 Ai thế nào?', 'Bộ phận thứ hai trả lời cho câu hỏi "thế nào?" (thật trong xanh).', ['Ai là gì?', 'Ai làm gì?', 'Câu cầu khiến']]
    ]
  },

  // --- LỚP 3: TIẾNG VIỆT 3 ---
  {
    id: 'vie_g3_u1',
    subject: 'vietnamese',
    gradeNum: 3,
    unitName: 'Bài 1: Biện pháp So sánh & Dấu câu (Chấm, Phẩy, Chấm hỏi, Chấm than)',
    description: 'Nhận diện phép so sánh sự vật có nét tương đồng và sử dụng đúng dấu câu (Tiếng Việt 3).',
    items: [
      ['Biện pháp So sánh', 'Đối chiếu sự vật này với sự vật khác có nét tương đồng (thường có từ: như, tựa, giống như, là)', 'Biện pháp tu từ', '✨ So sánh', '"Trẻ em như búp trên cành" — So sánh trẻ em với búp non.', ['Nhân hóa', 'Đảo ngữ', 'Nói quá']],
      ['So sánh ngang bằng', 'Dùng các từ: như, tựa như, giống như, là (VD: Mặt hồ phẳng lặng như gương.)', 'Biện pháp tu từ', '⚖️ Ngang bằng', '"Mặt hồ phẳng lặng như gương" — Từ so sánh: như.', ['So sánh hơn kém', 'Ẩn dụ', 'Hoán dụ']],
      ['So sánh hơn kém', 'Dùng các từ: hơn, kém, chẳng bằng (VD: Tiếng suối trong hơn tiếng hát.)', 'Biện pháp tu từ', '📈 Hơn kém', '"Ngọc chẳng sáng bằng lòng người" — Từ so sánh: chẳng bằng.', ['So sánh ngang bằng', 'Nhân hóa', 'Liệt kê']],
      ['Dấu phẩy (,)', 'Dùng để ngăn cách các bộ phận cùng chức vụ hoặc ngăn cách trạng ngữ (VD: Lan, Hoa, Mai đều chăm chỉ.)', 'Chính tả & Ngữ âm', '✏️ Dấu phẩy', '"Sáng nay, em đi học sớm" — Ngăn cách trạng ngữ chỉ thời gian.', ['Dấu chấm (.)', 'Dấu chấm hỏi (?)', 'Dấu hai chấm (:)']],
      ['Dấu chấm hỏi (?)', 'Đặt ở cuối câu hỏi (câu nghi vấn) (VD: Bạn đã làm xong bài tập chưa?)', 'Chính tả & Ngữ âm', '❓ Dấu chấm hỏi', 'Cuối câu dùng để hỏi luôn đặt dấu chấm hỏi (?).', ['Dấu chấm than (!)', 'Dấu chấm (.)', 'Dấu phẩy (,)']],
      ['Dấu chấm than (!)', 'Đặt ở cuối câu cảm hoặc câu khiến bộc lộ cảm xúc (VD: Ôi, bông hoa đẹp quá!)', 'Chính tả & Ngữ âm', '❗ Dấu chấm than', '"Chúc mừng bạn!" — Bộc lộ niềm vui, lời khen.', ['Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu gạch ngang (-)']]
    ]
  },

  // --- LỚP 4: TIẾNG VIỆT 4 (2 UNIT KỸ, MỖI UNIT 10 MỤC) ---
  {
    id: 'vie_g4_u1',
    subject: 'vietnamese',
    gradeNum: 4,
    unitName: 'Unit 1: Danh từ, Động từ, Tính từ & Mở rộng vốn từ Nhân hậu - Đoàn kết',
    description: 'Phân biệt Danh từ (chung/riêng), Động từ, Tính từ và vốn từ về lòng nhân hậu, đoàn kết (Tiếng Việt 4 - Kết nối tri thức).',
    items: [
      ['Danh từ chung', 'Tên gọi một loại sự vật nói chung, viết thường (VD: sông, núi, thành phố, học sinh)', 'Từ vựng & Nghĩa', '🏷️ Danh từ chung', '"Con sông quê em" — "sông" là danh từ chung.', ['Danh từ riêng', 'Động từ', 'Tính từ']],
      ['Danh từ riêng', 'Tên riêng của một người, địa danh, tổ chức; luôn viết HOA chữ cái đầu mỗi tiếng (VD: Hà Nội, Lê Lợi)', 'Từ vựng & Nghĩa', '🏛️ Danh từ riêng', '"Sông Hồng" — "Hồng" là danh từ riêng phải viết hoa.', ['Danh từ chung', 'Tính từ', 'Số từ']],
      ['Động từ', 'Từ chỉ hoạt động hoặc trạng thái của sự vật (VD: chạy, suy nghĩ, yêu thương, ngủ)', 'Ngữ pháp & Câu', '🏃 Động từ', '"Em suy nghĩ rất kỹ" — "suy nghĩ" là động từ chỉ trạng thái trí tuệ.', ['Danh từ', 'Tính từ', 'Quan hệ từ']],
      ['Tính từ', 'Từ miêu tả đặc điểm hoặc tính chất của sự vật, hoạt động, trạng thái (VD: hiền lành, rực rỡ, nhanh nhẹn)', 'Ngữ pháp & Câu', '🎨 Tính từ', '"Cánh đồng lúa chín vàng rực rỡ" — "vàng rực rỡ" là tính từ.', ['Danh từ', 'Động từ', 'Đại từ']],
      ['Nhân hậu', 'Có lòng thương người và hay làm điều thiện, biết cảm thông, giúp đỡ người khác', 'Từ vựng & Nghĩa', '💝 Nhân hậu', '"Người mẹ nhân hậu" — Trái nghĩa với độc ác, tàn nhẫn.', ['Ích kỷ', 'Kiêu ngạo', 'Thờ ơ']],
      ['Đoàn kết', 'Kết thành một khối thống nhất, cùng chung sức làm việc vì mục tiêu chung', 'Từ vựng & Nghĩa', '🤝 Đoàn kết', '"Đoàn kết là sức mạnh" — Đồng nghĩa với gắn bó, tương trợ.', ['Chia rẽ', 'Ghen tị', 'Xa lánh']],
      ['Trung thực', 'Ngay thẳng, thật thà, luôn tôn trọng sự thật, không gian dối', 'Từ vựng & Nghĩa', '💎 Trung thực', '"Cậu bé trung thực" — Trái nghĩa với gian dối, dối trá.', ['Gian dối', 'Nhút nhát', 'Lười biếng']],
      ['Nghị lực', 'Sức mạnh tinh thần giúp con người vượt qua khó khăn, thử thách', 'Từ vựng & Nghĩa', '🔥 Nghị lực', '"Vươn lên bằng nghị lực" — Đồng nghĩa với ý chí, quyết tâm.', ['Yếu đuối', 'Nản chí', 'Lơ đãng']],
      ['Quy tắc viết hoa tên người, tên địa lý Việt Nam', 'Viết hoa chữ cái đầu của tất cả các tiếng tạo thành tên riêng đó (VD: Nguyễn Trãi, Điện Biên Phủ)', 'Chính tả & Ngữ âm', '✍️ Viết hoa', 'Chú ý viết hoa tất cả các tiếng: "Thành phố Hồ Chí Minh".', ['Chỉ viết hoa tiếng đầu tiên', 'Không cần viết hoa', 'Chỉ viết hoa tiếng cuối']],
      ['Từ điển Tiếng Việt (Tra từ)', 'Sách giải thích nghĩa, từ loại và cách dùng của các từ, xếp theo thứ tự bảng chữ cái A, B, C...', 'Từ vựng & Nghĩa', '📚 Từ điển', 'Muốn tra nghĩa từ "nhân ái", ta mở mục chữ N.', ['Sách giáo khoa Toán', 'Tập bản đồ', 'Lịch sử']]
    ]
  },
  {
    id: 'vie_g4_u2',
    subject: 'vietnamese',
    gradeNum: 4,
    unitName: 'Unit 2: Biện pháp Nhân hóa, Chủ ngữ - Vị ngữ & Dấu ngoặc kép, Gạch ngang',
    description: '3 cách nhân hóa sinh động, xác định Chủ ngữ - Vị ngữ trong câu kể và công dụng dấu câu (Tiếng Việt 4 - Kết nối tri thức).',
    items: [
      ['Biện pháp Nhân hóa', 'Gọi hoặc tả con vật, cây cối, đồ vật bằng những từ ngữ vốn dùng để gọi hoặc tả con người', 'Biện pháp tu từ', '🌻 Nhân hóa', '"Ông mặt trời thức dậy" — Dùng từ gọi người (ông) và hoạt động (thức dậy) cho mặt trời.', ['So sánh', 'Đảo ngữ', 'Nói quá']],
      ['Nhân hóa bằng từ gọi người', 'Dùng từ xưng hô của người (ông, bà, cô, bác, anh, chị) để gọi vật (VD: chị Ong Nâu, bác Gấu)', 'Biện pháp tu từ', '🐝 Gọi như người', '"Chị Ong Nâu đi tìm mật" — Gọi con ong là "chị".', ['So sánh hơn kém', 'Liệt kê', 'Điệp ngữ']],
      ['Nhân hóa bằng từ tả hoạt động, tính nết người', 'Dùng từ tả hành động/tâm trạng người cho vật (VD: Hàng cây đứng nghiêm trang đón gió)', 'Biện pháp tu từ', '🌳 Tả như người', '"Dòng sông uốn mình ngủ say" — Ngủ say là hoạt động của người.', ['Ẩn dụ', 'Hoán dụ', 'Nói giảm']],
      ['Nhân hóa bằng cách trò chuyện với vật', 'Xưng hô thân mật với vật như nói với một người bạn (VD: Trâu ơi, ta bảo trâu này...)', 'Biện pháp tu từ', '💬 Trò chuyện', '"Ơi bông hoa nhỏ, sao em nở sớm thế?" — Nói chuyện trực tiếp với hoa.', ['So sánh ngang bằng', 'Câu hỏi tu từ', 'Chơi chữ']],
      ['Chủ ngữ (CN) trong câu', 'Bộ phận chính thứ nhất, chỉ người hoặc vật được nói đến; trả lời câu hỏi Ai? / Cái gì? / Con gì?', 'Ngữ pháp & Câu', '🎯 Chủ ngữ', 'Trong câu "Đàn chim đang bay lượn", Chủ ngữ là "Đàn chim".', ['Vị ngữ', 'Trạng ngữ', 'Định ngữ']],
      ['Vị ngữ (VN) trong câu', 'Bộ phận chính thứ hai, nêu hoạt động, trạng thái, đặc điểm của Chủ ngữ; trả lời Làm gì? / Thế nào? / Là gì?', 'Ngữ pháp & Câu', '⚡ Vị ngữ', 'Trong câu "Mùa xuân thật ấm áp", Vị ngữ là "thật ấm áp".', ['Chủ ngữ', 'Trạng ngữ', 'Bổ ngữ']],
      ['Trạng ngữ (TN) trong câu', 'Bộ phận phụ bổ sung ý nghĩa về thời gian, nơi chốn, nguyên nhân, mục đích (thường đứng đầu câu, ngăn bằng dấu phẩy)', 'Ngữ pháp & Câu', '⏰ Trạng ngữ', '"Vào mùa thu, lá vàng rơi đầy sân" — Trạng ngữ: "Vào mùa thu".', ['Chủ ngữ', 'Vị ngữ', 'Danh từ riêng']],
      ['Dấu gạch ngang (–)', 'Dùng để đánh dấu chỗ bắt đầu lời nói của nhân vật trong đối thoại hoặc đánh dấu các ý liệt kê', 'Chính tả & Ngữ âm', '➖ Dấu gạch ngang', 'Ngoài ra còn dùng nối các từ ngữ trong một liên danh (VD: chuyến tàu Hà Nội – Huế).', ['Dấu ngoặc kép', 'Dấu chấm hỏi', 'Dấu chấm than']],
      ['Dấu ngoặc kép (“ ”)', 'Dùng để dẫn lời nói trực tiếp của nhân vật hoặc đánh dấu từ ngữ được dùng với ý nghĩa đặc biệt', 'Chính tả & Ngữ âm', '❝ Dấu ngoặc kép', 'Bác Hồ dạy: “Non sông Việt Nam có trở nên tươi đẹp hay không...”', ['Dấu gạch ngang', 'Dấu ngoặc đơn', 'Dấu phẩy']],
      ['Dấu hai chấm (:)', 'Báo hiệu bộ phận đứng sau là lời nói trực tiếp của nhân vật hoặc lời giải thích, liệt kê', 'Chính tả & Ngữ âm', '： Dấu hai chấm', 'Mẹ dặn em: “Con nhớ đội mũ khi ra nắng nhé!”', ['Dấu chấm phẩy (;)', 'Dấu chấm (.)', 'Dấu hỏi (?)']]
    ]
  },

  // --- LỚP 5: TIẾNG VIỆT 5 ---
  {
    id: 'vie_g5_u1',
    subject: 'vietnamese',
    gradeNum: 5,
    unitName: 'Bài 1: Từ đồng nghĩa, Trái nghĩa, Đồng âm, Nhiều nghĩa & Câu ghép',
    description: 'Phân biệt các quan hệ nghĩa của từ và cấu tạo câu ghép (Tiếng Việt 5 - Kết nối tri thức).',
    items: [
      ['Từ đồng nghĩa', 'Những từ có nghĩa giống nhau hoặc gần giống nhau (VD: siêng năng – chăm chỉ; quả – trái)', 'Từ vựng & Nghĩa', '👯 Đồng nghĩa', '"Siêng năng" và "cần cù" là hai từ đồng nghĩa.', ['Từ trái nghĩa', 'Từ đồng âm', 'Từ láy']],
      ['Từ trái nghĩa', 'Những từ có nghĩa trái ngược nhau (VD: cao – thấp; dũng cảm – hèn nhát)', 'Từ vựng & Nghĩa', '⚖️ Trái nghĩa', '"Sáng" và "tối" là cặp từ trái nghĩa.', ['Từ đồng nghĩa', 'Từ đồng âm', 'Từ ghép']],
      ['Từ đồng âm', 'Những từ giống nhau về âm thanh nhưng nghĩa hoàn toàn khác nhau, không liên quan gì với nhau (VD: con đường – cân đường)', 'Từ vựng & Nghĩa', '🔊 Đồng âm', '"Đá bóng" (động từ) và "hòn đá" (danh từ) là từ đồng âm.', ['Từ nhiều nghĩa', 'Từ đồng nghĩa', 'Từ trái nghĩa']],
      ['Từ nhiều nghĩa', 'Từ có một nghĩa gốc và một hay nhiều nghĩa chuyển có mối liên hệ với nhau (VD: chân người – chân bàn, chân núi)', 'Từ vựng & Nghĩa', '🌿 Nhiều nghĩa', '"Mũi thuyền" là nghĩa chuyển từ "mũi" (bộ phận cơ thể).', ['Từ đồng âm', 'Từ trái nghĩa', 'Từ đơn']],
      ['Câu đơn', 'Câu chỉ có một cụm Chủ ngữ – Vị ngữ (một nòng cốt câu) (VD: Trời mưa to.)', 'Ngữ pháp & Câu', '1️⃣ Câu đơn', 'Dù câu dài hay ngắn, nếu chỉ có 1 cụm C–V thì vẫn là câu đơn.', ['Câu ghép', 'Câu đặc biệt', 'Từ phức']],
      ['Câu ghép', 'Câu do nhiều vế câu ghép lại; mỗi vế câu ghép có cấu tạo giống một câu đơn (có đủ CN – VN riêng)', 'Ngữ pháp & Câu', '🔗 Câu ghép', '"Trời mưa to nên đường rất trơn" — Có 2 vế câu nối bằng quan hệ từ "nên".', ['Câu đơn', 'Câu rút gọn', 'Cụm danh từ']]
    ]
  },

  // --- LỚP 6: NGỮ VĂN 6 ---
  {
    id: 'vie_g6_u1',
    subject: 'vietnamese',
    gradeNum: 6,
    unitName: 'Bài 1: Truyền thuyết, Cổ tích, Từ đơn/Từ phức & Ẩn dụ, Hoán dụ',
    description: 'Đặc trưng thể loại truyện dân gian, cấu tạo từ và hai biện pháp tu từ Ẩn dụ – Hoán dụ (Ngữ văn 6).',
    items: [
      ['Truyền thuyết', 'Loại truyện dân gian kể về các nhân vật và sự kiện có liên quan đến lịch sử thời quá khứ, thường có yếu tố kì ảo', 'Thể loại Văn học', '🐉 Truyền thuyết', 'Ví dụ: Thánh Gióng, Sơn Tinh Thủy Tinh, Sự tích Hồ Gươm.', ['Truyện cổ tích', 'Truyện ngụ ngôn', 'Truyện cười']],
      ['Truyện cổ tích', 'Truyện dân gian kể về cuộc đời của một số kiểu nhân vật quen thuộc (người mồ côi, người dũng sĩ), thể hiện ước mơ công bằng', 'Thể loại Văn học', '🧚 Cổ tích', 'Ví dụ: Thạch Sanh, Em bé thông minh, Cây khế.', ['Truyền thuyết', 'Truyện cười', 'Kí']],
      ['Từ đơn và Từ phức (Từ ghép, Từ láy)', 'Từ đơn có 1 tiếng; Từ phức có từ 2 tiếng trở lên gồm Từ ghép (quan hệ nghĩa) và Từ láy (quan hệ âm)', 'Từ vựng & Nghĩa', '🔤 Đơn & Phức', '"Xinh xắn", "lung linh" là từ láy; "sách vở", "xe đạp" là từ ghép.', ['Thành ngữ', 'Tục ngữ', 'Cụm động từ']],
      ['Biện pháp Ẩn dụ', 'Gọi tên sự vật, hiện tượng này bằng tên sự vật, hiện tượng khác có nét TƯƠNG ĐỒNG (so sánh ngầm)', 'Biện pháp tu từ', '🎭 Ẩn dụ', '"Người cha mái tóc bạc" (chỉ Bác Hồ) — Dựa trên nét tương đồng về tình yêu thương.', ['Hoán dụ', 'Nhân hóa', 'Nói quá']],
      ['Biện pháp Hoán dụ', 'Gọi tên sự vật, hiện tượng này bằng tên sự vật, hiện tượng khác có quan hệ GẦN GŨI (bộ phận – toàn thể, vật chứa – vật bị chứa)', 'Biện pháp tu từ', '👕 Hoán dụ', '"Áo nâu cùng với áo xanh" (chỉ người nông dân và công nhân) — Dấu hiệu trang phục gần gũi.', ['Ẩn dụ', 'So sánh', 'Điệp ngữ']],
      ['Thành ngữ', 'Loại cụm từ cố định, biểu thị một ý nghĩa hoàn chỉnh, thường mang tính hình tượng (VD: Lên thác xuống ghềnh)', 'Từ vựng & Nghĩa', '📜 Thành ngữ', 'Khác với tục ngữ (là câu hoàn chỉnh nêu kinh nghiệm), thành ngữ là cụm từ.', ['Tục ngữ', 'Từ láy', 'Câu ghép']]
    ]
  },

  // --- LỚP 7: NGỮ VĂN 7 ---
  {
    id: 'vie_g7_u1',
    subject: 'vietnamese',
    gradeNum: 7,
    unitName: 'Bài 1: Ca dao, Thơ bốn/năm chữ, Phó từ, Số từ & Nói giảm nói tránh',
    description: 'Thể thơ bốn chữ/năm chữ, từ loại Phó từ - Số từ và biện pháp Nói giảm nói tránh (Ngữ văn 7).',
    items: [
      ['Thơ bốn chữ và Thơ năm chữ', 'Thể thơ mỗi dòng có 4 tiếng hoặc 5 tiếng, nhịp 2/2 hoặc 2/3, 3/2, giàu nhạc điệu và hình ảnh', 'Thể loại Văn học', '🎶 Thơ 4-5 chữ', 'Ví dụ: "Đồng dao mùa xuân" (Nguyễn Khoa Điềm), "Gặp lá cơm nếp".', ['Thơ lục bát', 'Thơ thất ngôn bát cú', 'Truyện ngắn']],
      ['Phó từ', 'Từ chuyên đi kèm động từ, tính từ để bổ sung ý nghĩa về thời gian, mức độ, sự tiếp diễn, phủ định (VD: đã, đang, sẽ, rất, không)', 'Ngữ pháp & Câu', '🔧 Phó từ', '"Em đã đọc xong cuốn sách" — "đã" là phó từ chỉ thời gian quá khứ.', ['Số từ', 'Danh từ', 'Thán từ']],
      ['Số từ', 'Từ chỉ số lượng và thứ tự của sự vật (VD: ba quyển vở; đứng thứ nhất)', 'Ngữ pháp & Câu', '🔢 Số từ', 'Khi đứng trước danh từ chỉ số lượng (ba chiếc lá); đứng sau danh từ chỉ thứ tự (tầng ba).', ['Phó từ', 'Đại từ', 'Trợ từ']],
      ['Nói giảm nói tránh', 'Biện pháp tu từ dùng cách diễn đạt tế nhị, uyển chuyển để tránh gây cảm giác quá đau buồn, ghê sợ hoặc nặng nề', 'Biện pháp tu từ', '🕊️ Nói giảm', '"Bác đã đi rồi sao, Bác ơi!" — Dùng "đi" thay cho từ "mất/chết".', ['Nói quá', 'Chơi chữ', 'Điệp ngữ']],
      ['Nói quá (Khoa trương)', 'Phóng đại mức độ, quy mô, tính chất của sự vật nhằm nhấn mạnh, gây ấn tượng (VD: Cày đồng đang buổi ban trưa / Mồ hôi thánh thót như mưa ruộng cày)', 'Biện pháp tu từ', '📣 Nói quá', 'Nói quá không phải là nói dối mà là nghệ thuật nhấn mạnh cảm xúc.', ['Nói giảm nói tránh', 'Hoán dụ', 'Liệt kê']],
      ['Từ Hán Việt', 'Những từ tiếng Việt có nguồn gốc từ tiếng Hán được Việt hóa, thường mang sắc thái trang trọng (VD: giang sơn, nhi đồng, hi sinh)', 'Từ vựng & Nghĩa', '🏮 Hán Việt', '"Phụ mẫu" (cha mẹ), "khán giả" (người xem) là từ Hán Việt.', ['Từ thuần Việt', 'Từ láy', 'Phương ngữ']]
    ]
  },

  // --- LỚP 8: NGỮ VĂN 8 ---
  {
    id: 'vie_g8_u1',
    subject: 'vietnamese',
    gradeNum: 8,
    unitName: 'Bài 1: Thơ Đường luật, Trợ từ, Thán từ, Đảo ngữ & Câu hỏi tu từ',
    description: 'Đặc điểm thơ Thất ngôn bát cú/Tứ tuyệt Đường luật, Trợ từ - Thán từ và Đảo ngữ, Câu hỏi tu từ (Ngữ văn 8).',
    items: [
      ['Thơ Thất ngôn bát cú Đường luật', 'Bài thơ gồm 8 câu, mỗi câu 7 chữ, niêm luật chặt chẽ (Đề – Thực – Luận – Kết), gieo vần ở cuối câu 1, 2, 4, 6, 8', 'Thể loại Văn học', '📜 Đường luật', 'Ví dụ: "Qua Đèo Ngang" (Bà Huyện Thanh Quan), "Thu điếu" (Nguyễn Khuyến).', ['Thơ tự do', 'Thơ lục bát', 'Thơ năm chữ']],
      ['Trợ từ', 'Từ chuyên đi kèm một từ ngữ trong câu để nhấn mạnh hoặc biểu thị thái độ đánh giá (VD: những, có, chính, đích, ngay)', 'Ngữ pháp & Câu', '✨ Trợ từ', '"Chính bạn ấy đã giúp mình" — "Chính" là trợ từ nhấn mạnh.', ['Thán từ', 'Số từ', 'Phó từ']],
      ['Thán từ', 'Từ dùng để bộc lộ trực tiếp tình cảm, cảm xúc hoặc dùng để gọi đáp (VD: ôi, chao ôi, trời ơi, vâng, dạ, này)', 'Ngữ pháp & Câu', '😮 Thán từ', '"Than ôi! Thời oanh liệt nay còn đâu!" — "Than ôi" là thán từ.', ['Trợ từ', 'Quan hệ từ', 'Phó từ']],
      ['Biện pháp Đảo ngữ', 'Thay đổi trật tự cấu tạo ngữ pháp thông thường của câu để nhấn mạnh đặc điểm, hoạt động (VD: Lom khom dưới núi, tiều vài chú)', 'Biện pháp tu từ', '🔄 Đảo ngữ', 'Đưa vị ngữ "Lom khom dưới núi" lên trước chủ ngữ "tiều vài chú" để nhấn mạnh dáng vẻ.', ['Liệt kê', 'Nói giảm', 'Hoán dụ']],
      ['Câu hỏi tu từ', 'Câu có hình thức câu hỏi nhưng không dùng để hỏi mà để khẳng định, phủ định hoặc bộc lộ cảm xúc', 'Biện pháp tu từ', '❓ Câu hỏi tu từ', '"Nào đâu những đêm vàng bên bờ suối?" — Thể hiện nỗi nhớ tiếc khôn nguôi.', ['Câu cầu khiến', 'Câu trần thuật', 'Nói quá']],
      ['Biện pháp Liệt kê', 'Sắp xếp nối tiếp hàng loạt từ hay cụm từ cùng loại để diễn tả đầy đủ, sâu sắc hơn (VD: tre giữ làng, giữ nước, giữ mái nhà tranh)', 'Biện pháp tu từ', '📋 Liệt kê', 'Tạo nhịp điệu dồn dập và nhấn mạnh nhiều khía cạnh của sự vật.', ['Đảo ngữ', 'Ẩn dụ', 'Nói giảm']]
    ]
  },

  // --- LỚP 9: NGỮ VĂN 9 ---
  {
    id: 'vie_g9_u1',
    subject: 'vietnamese',
    gradeNum: 9,
    unitName: 'Bài 1: Truyện Nôm (Truyện Kiều), Khởi ngữ, Thành phần biệt lập & Chơi chữ',
    description: 'Giá trị Truyện Kiều, Thành phần Khởi ngữ – Biệt lập (Tình thái, Cảm thán, Gọi đáp, Chêm xen) và Chơi chữ (Ngữ văn 9).',
    items: [
      ['Truyện thơ Nôm & Truyện Kiều', 'Tác phẩm tự sự viết bằng thơ lục bát bằng chữ Nôm; "Truyện Kiều" của Nguyễn Du gồm 3.254 câu thơ lục bát kiệt tác', 'Thể loại Văn học', '📖 Truyện Kiều', 'Nghệ thuật tả cảnh ngụ tình bậc thầy: "Buồn trông cửa bể chiều hôm...".', ['Thơ Đường luật', 'Truyện truyền kỳ', 'Kịch nói']],
      ['Thành phần Khởi ngữ', 'Thành phần câu đứng trước Chủ ngữ để nêu lên đề tài được nói đến trong câu (thường có: về, đối với, còn... hoặc từ "thì")', 'Ngữ pháp & Câu', '🚩 Khởi ngữ', '"Giàu, tôi cũng giàu rồi" hoặc "Về môn Văn, bạn ấy học rất giỏi."', ['Trạng ngữ', 'Thành phần cảm thán', 'Vị ngữ']],
      ['Thành phần Tình thái', 'Thành phần biệt lập thể hiện cách nhìn của người nói đối với sự việc (VD: chắc chắn, có lẽ, dường như, hình như)', 'Ngữ pháp & Câu', '🤔 Tình thái', '"Có lẽ trời sắp mưa rồi" — "Có lẽ" thể hiện độ tin cậy phỏng đoán.', ['Thành phần gọi - đáp', 'Thành phần phụ chú', 'Khởi ngữ']],
      ['Thành phần Phụ chú (Chêm xen)', 'Thành phần biệt lập dùng để bổ sung chi tiết cho nội dung chính, thường đặt giữa hai dấu gạch ngang, hai dấu phẩy hoặc trong ngoặc đơn', 'Ngữ pháp & Câu', '📌 Phụ chú', '"Cô bé nhà bên — người bạn thân của tôi — vừa chuyển đi."', ['Thành phần tình thái', 'Thành phần cảm thán', 'Chủ ngữ']],
      ['Biện pháp Chơi chữ', 'Lợi dụng đặc sắc về âm, về nghĩa của từ ngữ để tạo sắc thái dí dỏm, hài hước (VD: Con ngựa đá con ngựa đá)', 'Biện pháp tu từ', '🎲 Chơi chữ', 'Thường dùng từ đồng âm, nói lái, điệp âm trong ca dao và thơ trào phúng.', ['Nói giảm nói tránh', 'Hoán dụ', 'Đảo ngữ']],
      ['Biện pháp Điệp ngữ', 'Lặp đi lặp lại một từ ngữ (hoặc cả một câu) để làm nổi bật ý và gây cảm xúc mạnh', 'Biện pháp tu từ', '🔁 Điệp ngữ', '"Đoàn kết, đoàn kết, đại đoàn kết / Thành công, thành công, đại thành công."', ['Liệt kê', 'Chơi chữ', 'Nói quá']]
    ]
  }
];
