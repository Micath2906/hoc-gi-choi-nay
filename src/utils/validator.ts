import {
  LessonPack,
  LessonItem,
  TrainTrack,
  TrainCarriage,
  ValidationResult,
  VisualMode
} from '../types/schema';

const VALID_VISUAL_MODES: VisualMode[] = ['ai_cartoon', 'formula_card', 'math_visual'];

export function validateLessonPack(rawInput: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  let parsed: any = rawInput;
  if (typeof rawInput === 'string') {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      return { valid: false, errors: ['Dữ liệu JSON đang trống. Vui lòng dán nội dung JSON hợp lệ.'], warnings: [] };
    }
    try {
      parsed = JSON.parse(trimmed);
    } catch (err: any) {
      return {
        valid: false,
        errors: [`Lỗi cú pháp JSON: ${err?.message || 'Không thể phân tích cú pháp JSON.'}`],
        warnings: []
      };
    }
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      valid: false,
      errors: ['Gói bài học (Lesson Pack) phải là một đối tượng JSON (Object) ở cấp cao nhất.'],
      warnings: []
    };
  }

  // 1. Check lesson_id
  if (typeof parsed.lesson_id !== 'string' || !parsed.lesson_id.trim()) {
    errors.push('Thiếu trường bắt buộc "lesson_id" (chuỗi ký tự định danh bài học).');
  }

  // 2. Check meta
  if (!parsed.meta || typeof parsed.meta !== 'object') {
    errors.push('Thiếu đối tượng "meta" (thông tin môn học, lớp, SGK, bài/chủ đề).');
  } else {
    const m = parsed.meta;
    if (typeof m.subject !== 'string' || !m.subject.trim()) {
      errors.push('Thiếu "meta.subject" (ví dụ: "english", "chemistry", "math").');
    }
    if (typeof m.grade_or_age !== 'string' || !m.grade_or_age.trim()) {
      errors.push('Thiếu "meta.grade_or_age" (ví dụ: "Lớp 8", "Grade 6").');
    }
    if (typeof m.textbook !== 'string' || !m.textbook.trim()) {
      errors.push('Thiếu "meta.textbook" (ví dụ: "Global Success", "KHTN 8").');
    }
    if (typeof m.unit_or_topic !== 'string' || !m.unit_or_topic.trim()) {
      errors.push('Thiếu "meta.unit_or_topic" (ví dụ: "Unit 1: Local Community").');
    }
    if (typeof m.theme_style !== 'string' || !m.theme_style.trim()) {
      warnings.push('Trường "meta.theme_style" chưa đặt, tự động chuẩn hóa thành "tactile-cartoon-2d".');
    }
  }

  // 3. Check items
  if (!Array.isArray(parsed.items)) {
    errors.push('Trường "items" phải là một mảng danh sách các thẻ kiến thức.');
  } else if (parsed.items.length === 0) {
    errors.push('Danh sách "items" không được rỗng (cần ít nhất 2 mục để chơi các minigame).');
  } else {
    parsed.items.forEach((item: any, idx: number) => {
      const label = `items[${idx}]`;
      if (!item || typeof item !== 'object') {
        errors.push(`${label} không phải là đối tượng hợp lệ.`);
        return;
      }
      if (typeof item.id !== 'string' || !item.id.trim()) {
        errors.push(`${label}: Thiếu "id" (mã định danh mục kiến thức).`);
      }
      if (typeof item.primary_label !== 'string' || !item.primary_label.trim()) {
        errors.push(`${label}: Thiếu "primary_label" (từ vựng / công thức / khái niệm chính).`);
      }
      if (typeof item.secondary_label !== 'string' || !item.secondary_label.trim()) {
        errors.push(`${label}: Thiếu "secondary_label" (nghĩa / tên gọi / giải thích).`);
      }
      if (typeof item.detail_hint !== 'string' || !item.detail_hint.trim()) {
        errors.push(`${label}: Thiếu "detail_hint" (gợi ý sư phạm khi học sinh thao tác sai).`);
      }
      if (typeof item.jar_bucket !== 'string' || !item.jar_bucket.trim()) {
        errors.push(`${label}: Thiếu "jar_bucket" (nhãn hũ phân loại kiến thức).`);
      }
      if (!Array.isArray(item.pop_distractors) || item.pop_distractors.length < 2) {
        errors.push(`${label}: "pop_distractors" phải là mảng chứa ít nhất 2-3 phương án gây nhiễu.`);
      } else if (item.pop_distractors.some((d: any) => typeof d !== 'string' || !d.trim())) {
        errors.push(`${label}: Tất cả phần tử trong "pop_distractors" phải là chuỗi ký tự khác rỗng.`);
      }

      if (!item.visual || typeof item.visual !== 'object') {
        errors.push(`${label}: Thiếu đối tượng "visual".`);
      } else {
        if (!VALID_VISUAL_MODES.includes(item.visual.mode)) {
          errors.push(
            `${label}: "visual.mode" phải thuộc một trong: ${VALID_VISUAL_MODES.join(' | ')} (nhận được "${item.visual.mode}").`
          );
        }
        if (typeof item.visual.prompt !== 'string') {
          errors.push(`${label}: "visual.prompt" phải là chuỗi mô tả hình ảnh.`);
        }
        if (typeof item.visual.fallback_emoji_or_badge !== 'string' || !item.visual.fallback_emoji_or_badge.trim()) {
          errors.push(`${label}: Thiếu "visual.fallback_emoji_or_badge" (emoji hoặc ký hiệu hiển thị).`);
        }
      }
    });
  }

  // 4. Check train_tracks
  if (!Array.isArray(parsed.train_tracks)) {
    errors.push('Trường "train_tracks" phải là mảng các thử thách Đoàn Tàu Nối Chuỗi.');
  } else if (parsed.train_tracks.length === 0) {
    warnings.push('Mảng "train_tracks" đang trống — Hệ thống sẽ tự động tổng hợp đường ray từ danh sách items khi chơi Đoàn Tàu.');
  } else {
    parsed.train_tracks.forEach((track: any, tIdx: number) => {
      const tLabel = `train_tracks[${tIdx}]`;
      if (!track || typeof track !== 'object') {
        errors.push(`${tLabel} không phải là đối tượng hợp lệ.`);
        return;
      }
      if (typeof track.track_id !== 'string' || !track.track_id.trim()) {
        errors.push(`${tLabel}: Thiếu "track_id".`);
      }
      if (typeof track.goal_hint !== 'string' || !track.goal_hint.trim()) {
        errors.push(`${tLabel}: Thiếu "goal_hint" (mục tiêu nối chuỗi đoàn tàu).`);
      }
      if (!track.locomotive || typeof track.locomotive !== 'object') {
        errors.push(`${tLabel}: Thiếu "locomotive" (đầu tàu).`);
      } else {
        if (typeof track.locomotive.slot !== 'string' || !track.locomotive.slot.trim()) {
          errors.push(`${tLabel}.locomotive: Thiếu "slot".`);
        }
        if (typeof track.locomotive.value !== 'string' || !track.locomotive.value.trim()) {
          errors.push(`${tLabel}.locomotive: Thiếu "value".`);
        }
      }

      if (!Array.isArray(track.carriages) || track.carriages.length === 0) {
        errors.push(`${tLabel}: "carriages" phải là mảng có ít nhất 1 toa tàu.`);
      } else {
        track.carriages.forEach((car: any, cIdx: number) => {
          const cLabel = `${tLabel}.carriages[${cIdx}]`;
          if (typeof car.order !== 'number') {
            errors.push(`${cLabel}: "order" phải là số thứ tự toa tàu.`);
          }
          if (typeof car.slot !== 'string' || !car.slot.trim()) {
            errors.push(`${cLabel}: Thiếu "slot" (vai trò toa tàu).`);
          }
          if (typeof car.correct !== 'string' || !car.correct.trim()) {
            errors.push(`${cLabel}: Thiếu "correct" (đáp án đúng của toa).`);
          }
          if (!Array.isArray(car.options) || car.options.length < 2) {
            errors.push(`${cLabel}: "options" phải là mảng chứa ít nhất 2 lựa chọn.`);
          } else if (!car.options.includes(car.correct)) {
            errors.push(`${cLabel}: Mảng "options" bắt buộc phải chứa đáp án đúng ("${car.correct}").`);
          }
          if (typeof car.wrong_feedback !== 'string' || !car.wrong_feedback.trim()) {
            errors.push(`${cLabel}: Thiếu "wrong_feedback" (phản hồi sư phạm khi nối sai toa).`);
          }
        });
      }
    });
  }

  if (errors.length > 0) {
    return { valid: false, errors, warnings };
  }

  const normalizedPack: LessonPack = {
    lesson_id: parsed.lesson_id.trim(),
    meta: {
      subject: parsed.meta.subject.trim().toLowerCase(),
      grade_or_age: parsed.meta.grade_or_age.trim(),
      textbook: parsed.meta.textbook.trim(),
      unit_or_topic: parsed.meta.unit_or_topic.trim(),
      theme_style: (parsed.meta.theme_style || 'tactile-cartoon-2d').trim(),
      ...(parsed.meta.topic_summary_vi ? { topic_summary_vi: String(parsed.meta.topic_summary_vi).trim() } : {}),
      ...(typeof parsed.meta.is_time_lesson === 'boolean' ? { is_time_lesson: parsed.meta.is_time_lesson } : {})
    },
    items: parsed.items.map((it: LessonItem) => ({
      id: it.id.trim(),
      primary_label: it.primary_label.trim(),
      secondary_label: it.secondary_label.trim(),
      detail_hint: it.detail_hint.trim(),
      jar_bucket: it.jar_bucket.trim(),
      pop_distractors: it.pop_distractors.map((d) => d.trim()),
      visual: {
        mode: it.visual.mode,
        prompt: it.visual.prompt.trim(),
        fallback_emoji_or_badge: it.visual.fallback_emoji_or_badge.trim(),
        ...(it.visual.image_url ? { image_url: it.visual.image_url } : {})
      }
    })),
    train_tracks: (parsed.train_tracks || []).map((tr: TrainTrack) => ({
      track_id: tr.track_id.trim(),
      goal_hint: tr.goal_hint.trim(),
      locomotive: {
        slot: tr.locomotive.slot.trim(),
        value: tr.locomotive.value.trim()
      },
      carriages: [...tr.carriages]
        .sort((a: TrainCarriage, b: TrainCarriage) => a.order - b.order)
        .map((c: TrainCarriage, index: number) => ({
          order: index + 1,
          slot: c.slot.trim(),
          correct: c.correct.trim(),
          options: c.options.map((o) => o.trim()),
          wrong_feedback: c.wrong_feedback.trim()
        }))
    })),
    ...(Array.isArray(parsed.grammar_points) ? { grammar_points: parsed.grammar_points } : {}),
    ...(Array.isArray(parsed.sentence_builders) ? { sentence_builders: parsed.sentence_builders } : {}),
    ...(Array.isArray(parsed.clock_challenges) ? { clock_challenges: parsed.clock_challenges } : {})
  };

  // Auto-generate fallback train tracks if none were provided so Chain Train game is always playable
  if (normalizedPack.train_tracks.length === 0 && normalizedPack.items.length >= 2) {
    normalizedPack.train_tracks = synthesizeTrainTracksFromItems(normalizedPack.items, normalizedPack.meta.unit_or_topic);
  }

  return {
    valid: true,
    errors: [],
    warnings,
    pack: normalizedPack
  };
}

export function synthesizeTrainTracksFromItems(items: LessonItem[], topicName: string): TrainTrack[] {
  if (items.length === 0) return [];
  const sampleItems = items.slice(0, 4);
  return sampleItems.map((item, idx) => {
    const distractors = item.pop_distractors.slice(0, 2);
    const otherSecondary = items
      .filter((x) => x.id !== item.id)
      .map((x) => x.secondary_label)
      .slice(0, 2);
    while (otherSecondary.length < 2) {
      otherSecondary.push('Khái niệm khác', 'Chưa chính xác');
    }
    const allBuckets = Array.from(new Set(items.map((x) => x.jar_bucket)));
    const otherBuckets = allBuckets.filter((b) => b !== item.jar_bucket);
    while (otherBuckets.length < 2) {
      otherBuckets.push('Nhóm phụ', 'Nhóm ngoại lệ');
    }

    return {
      track_id: `auto_track_${idx + 1}`,
      goal_hint: `Hoàn thiện chuỗi kiến thức cho "${item.primary_label}" (${topicName})`,
      locomotive: {
        slot: 'Khái niệm gốc',
        value: `${item.visual.fallback_emoji_or_badge} ${item.primary_label}`
      },
      carriages: [
        {
          order: 1,
          slot: 'Phân loại Hũ',
          correct: item.jar_bucket,
          options: shuffleDeterministic([item.jar_bucket, otherBuckets[0], otherBuckets[1]], idx + 1),
          wrong_feedback: `Chưa khớp! "${item.primary_label}" thuộc nhóm "${item.jar_bucket}". ${item.detail_hint}`
        },
        {
          order: 2,
          slot: 'Ý nghĩa / Bản chất',
          correct: item.secondary_label,
          options: shuffleDeterministic([item.secondary_label, otherSecondary[0], otherSecondary[1]], idx + 2),
          wrong_feedback: `Hãy nhớ: "${item.primary_label}" có nghĩa/bản chất là "${item.secondary_label}".`
        },
        {
          order: 3,
          slot: 'Nhận diện chuẩn',
          correct: item.primary_label,
          options: shuffleDeterministic([item.primary_label, distractors[0] || 'Nhiễu A', distractors[1] || 'Nhiễu B'], idx + 3),
          wrong_feedback: `Cẩn thận nhầm lẫn với phương án nhiễu! Đáp án chuẩn là "${item.primary_label}".`
        }
      ]
    };
  });
}

function shuffleDeterministic<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (seed + i * 7) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildAISystemPrompt(
  subject: string,
  gradeOrAge: string,
  textbook: string,
  unitOrTopic: string,
  rawNotes: string
): string {
  const defaultVisualMode: VisualMode =
    subject === 'chemistry' ? 'formula_card' : subject === 'math' ? 'math_visual' : 'ai_cartoon';

  return `Bạn là Chuyên gia Thiết kế Giáo án Gamification đa môn theo chuẩn "Học Gì Chơi Nấy" (2D Tactile Cartoon).
Hãy chuyển đổi danh sách kiến thức dưới đây thành ĐÚNG 1 đối tượng JSON duy nhất (không kèm giải thích ngoài JSON) tuân thủ tuyệt đối Unified JSON Schema sau:

Thông tin bài học:
- Môn học (meta.subject): "${subject}"
- Khối lớp / Độ tuổi (meta.grade_or_age): "${gradeOrAge}"
- Bộ sách giáo khoa (meta.textbook): "${textbook}"
- Bài / Chủ đề (meta.unit_or_topic): "${unitOrTopic}"
- Chế độ hiển thị mặc định (visual.mode): "${defaultVisualMode}"

Nội dung kiến thức đầu vào:
${rawNotes.trim() || '(Tự động đề xuất 6-8 mục kiến thức trọng tâm và 3 đường ray đoàn tàu bám sát SGK cho chủ đề trên)'}

Cấu trúc JSON bắt buộc:
{
  "lesson_id": "${subject}_${Date.now()}",
  "meta": {
    "subject": "${subject}",
    "grade_or_age": "${gradeOrAge}",
    "textbook": "${textbook}",
    "unit_or_topic": "${unitOrTopic}",
    "theme_style": "tactile-cartoon-2d"
  },
  "items": [
    {
      "id": "item_1",
      "primary_label": "Từ vựng / Công thức / Biểu thức chính",
      "secondary_label": "Nghĩa tiếng Việt / Tên gọi chất / Kết quả giải thích",
      "detail_hint": "Gợi ý sư phạm ngắn gọn, thân thiện giúp học sinh hiểu vì sao khi chọn sai",
      "jar_bucket": "Nhóm phân loại (VD: Danh từ / Động từ, hoặc Oxide / Acid / Base / Muối, hoặc Hằng đẳng thức / Phân thức)",
      "pop_distractors": ["Phương án nhiễu 1", "Phương án nhiễu 2", "Phương án nhiễu 3"],
      "visual": {
        "mode": "${defaultVisualMode}",
        "prompt": "2D tactile cartoon illustration of ..., thick dark brown outline, warm cream background",
        "fallback_emoji_or_badge": "Emoji hoặc ký hiệu ngắn gọn (VD: 🏺, H₂SO₄, a²-b²)"
      }
    }
  ],
  "train_tracks": [
    {
      "track_id": "track_1",
      "goal_hint": "Mô tả mục tiêu nối chuỗi câu ngữ pháp / phương trình hóa học / biến đổi toán học",
      "locomotive": {
        "slot": "Đầu tàu (VD: Chủ ngữ / Chất tham gia / Vế trái)",
        "value": "Giá trị đầu tàu"
      },
      "carriages": [
        {
          "order": 1,
          "slot": "Vai trò toa 1",
          "correct": "Đáp án đúng toa 1",
          "options": ["Đáp án đúng toa 1", "Nhiễu A", "Nhiễu B"],
          "wrong_feedback": "Giải thích nhẹ nhàng vì sao lắp toa này chưa khớp"
        }
      ]
    }
  ]
}`;
}
