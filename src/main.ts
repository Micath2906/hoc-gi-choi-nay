import './styles/tactileCartoon.css';
import './styles/visualFirst.css';
import {
  GrammarPoint,
  LessonItem,
  LessonPack,
  MinigameId,
  SubjectDefinition,
  VisualMode,
  VisualSourceType
} from './types/schema';
import { GRADES_LIST, TOPIC_CATALOG, topicCatalogToLessonPack } from './data/starterPacks';
import { getGrammarPointsForPack, isTimeLessonPack } from './data/grammarCatalog';
import {
  buildUnifiedCartoonPrompt,
  generateSeededCartoonUrl,
  getTopicBannerIllustrationUrl,
  getVisualSourceLabel,
  renderCartoonItemVisual,
  setCachedCartoonImage
} from './utils/cartoonArtEngine';
import {
  CuratedSceneFilter,
  auditItemVisual,
  renderCartoonScene,
  renderCartoonSceneById,
  searchCuratedSvgScenes
} from './utils/cartoonSceneRenderer';
import {
  InternetImageResult,
  InternetSearchFilter,
  buildKidFriendlySearchChips,
  resolveOnlineImageForItem,
  searchInternetImages
} from './utils/onlineImageFetcher';
import { getPhoneticForItem } from './utils/phonetics';
import {
  addCustomSubject,
  deleteLessonPack,
  loadActiveLessonPack,
  loadAllSubjects,
  loadSavedLessonPacks,
  resetStarterPacks,
  saveActiveLessonPack,
  upsertLessonPack
} from './utils/storageManager';
import { soundEngine } from './utils/soundEngine';
import {
  buildAISystemPrompt,
  synthesizeTrainTracksFromItems,
  validateLessonPack
} from './utils/validator';
import {
  escapeHtml,
  getImageGenConfig,
  saveImageGenConfig
} from './utils/visualRenderer';
import { mountFlipMatchGame } from './games/flipMatchGame';
import { mountConceptPopGame } from './games/conceptPopGame';
import { mountSortingJarsGame } from './games/sortingJarsGame';
import { mountChainTrainGame } from './games/chainTrainGame';
import { mountWordTyperGame } from './games/wordTyperGame';
import { mountWhackMoleGame } from './games/whackMoleGame';
import { mountBalanceScaleGame } from './games/balanceScaleGame';
import { mountPictureSentenceGame } from './games/pictureSentenceGame';
import { mountClockTimeGame } from './games/clockTimeGame';

/**
 * Clean 4-Step Guided Flow:
 * 1. 'step_subject_grade' : Chọn Môn học & Chọn Lớp (Lớp 1 -> Lớp 9)
 * 2. 'step_unit_editor'   : Chọn Bài học / Unit (kèm mục Chỉnh sửa / Thêm bớt kiến thức)
 * 3. 'step_pick_game'     : Chọn Loại Trò Chơi (7 Minigames)
 * 4. 'step_play_game'     : Màn hình Chơi Game tập trung
 */
type FlowStep = 'step_subject_grade' | 'step_unit_editor' | 'step_pick_game' | 'step_play_game';

interface GameCardInfo {
  id: MinigameId;
  icon: string;
  title: string;
  subtitle: string;
  desc: string;
  color: string;
  timeLessonOnly?: boolean;
  skill: 'vocab' | 'grammar';
}

type LearningMode = 'vocab' | 'grammar' | 'mixed';

const LEARNING_MODES: { id: LearningMode; icon: string; title: string; sub: string; color: string }[] = [
  { id: 'vocab', icon: '🔤', title: 'Học Từ Vựng', sub: 'Nhớ từ & nghĩa qua hình', color: '#F4B942' },
  { id: 'grammar', icon: '🧩', title: 'Học Ngữ Pháp', sub: 'Ghép câu đúng cấu trúc', color: '#72C3DC' },
  { id: 'mixed', icon: '🎲', title: 'Hỗn Hợp', sub: 'Ôn tập tất cả', color: '#95D5B2' }
];

const MINIGAME_CATALOG: GameCardInfo[] = [
  {
    id: 'picture_sentence',
    skill: 'grammar',
    icon: '🖼️',
    title: 'Đặt Câu Theo Hình',
    subtitle: 'Picture Sentence & Grammar Builder',
    desc: 'Quan sát tranh minh họa & mẫu ngữ pháp SGK rồi xếp các thẻ từ (hoặc gõ câu) để hoàn thành câu đúng ngữ pháp.',
    color: '#E9C46A'
  },
  {
    id: 'clock_time',
    skill: 'grammar',
    icon: '⏰',
    title: 'Xoay Kim Đồng Hồ',
    subtitle: 'Tactile Clock Dial (Time Unit Only)',
    desc: 'Đọc câu chỉ giờ bằng chữ tiếng Anh rồi kéo xoay Kim Giờ & Kim Phút trên mặt đồng hồ gỗ sao cho khớp chính xác.',
    color: '#F4A261',
    timeLessonOnly: true
  },
  {
    id: 'word_typer',
    skill: 'vocab',
    icon: '⌨️',
    title: 'Đoán Hình Gõ Chữ',
    subtitle: 'Picture & Clue Word Typer',
    desc: 'Xem thẻ hình minh họa & gợi ý (đã ẩn từ khóa) rồi chạm phím chữ gỗ hoặc gõ bàn phím để ghép đúng từ/công thức.',
    color: '#F4A261'
  },
  {
    id: 'flip_match',
    skill: 'vocab',
    icon: '🃏',
    title: 'Lật Thẻ Ghép Cặp',
    subtitle: 'Cartoon Card Flip & Match',
    desc: 'Lật mở các tấm thẻ 3D để tìm cặp Khái niệm/Từ vựng khớp với Ý nghĩa/Minh họa.',
    color: '#F4B942'
  },
  {
    id: 'concept_pop',
    skill: 'vocab',
    icon: '🫧',
    title: 'Bong Bóng Khái Niệm',
    subtitle: 'Visual Concept Pop',
    desc: 'Ngắm mục tiêu ở trạm trung tâm và chạm nổ bong bóng mang đáp án đúng trước khi bay lên đỉnh.',
    color: '#72C3DC'
  },
  {
    id: 'sorting_jars',
    skill: 'vocab',
    icon: '🫙',
    title: 'Hũ Phân Loại',
    subtitle: 'Subject Sorting Jars',
    desc: 'Kéo thả hoặc chạm để phân loại các viên kẹo kiến thức vào đúng chiếc Hũ thủy tinh.',
    color: '#A8DADC'
  },
  {
    id: 'chain_train',
    skill: 'grammar',
    icon: '🚂',
    title: 'Đoàn Tàu Nối Chuỗi',
    subtitle: 'Grammar & Chain Train',
    desc: 'Lắp từng toa tàu theo đúng thứ tự ngữ pháp, phương trình hóa học hoặc bước giải toán.',
    color: '#F28482'
  },
  {
    id: 'whack_mole',
    skill: 'vocab',
    icon: '🔨',
    title: 'Đập Chuột Khái Niệm',
    subtitle: 'Whack-a-Concept Mole',
    desc: 'Phản xạ nhanh gõ búa vào chú chuột đang giơ tấm biển khớp với yêu cầu trên bảng gỗ.',
    color: '#E9C46A'
  },
  {
    id: 'balance_scale',
    skill: 'vocab',
    icon: '⚖️',
    title: 'Cân Đòn Cân Bằng',
    subtitle: 'Balance Scale Lab',
    desc: 'Chọn quả cân kiến thức đặt lên đĩa cân bên phải để cân bằng hoàn hảo với đề bài ở đĩa trái.',
    color: '#95D5B2'
  }
];

export class HocGiChoiNayApp {
  private root: HTMLElement;
  private subjects: SubjectDefinition[] = [];
  private savedPacks: LessonPack[] = [];
  private activePack: LessonPack;
  private currentSubjectId: string;
  private currentGrade: string;

  private currentStep: FlowStep = 'step_subject_grade';
  private showLessonEditorPanel: boolean = false;
  private showJsonAiModal: boolean = false;
  private showNoodlesModal: boolean = false;

  private activeMinigame: MinigameId = 'word_typer';
  private learningMode: LearningMode = 'vocab';
  private unitDetailTab: 'vocab' | 'grammar' = 'vocab';
  private unmountCurrentGame: (() => void) | null = null;

  private jsonEditorText: string = '';
  private jsonValidationMessage: { type: 'ok' | 'error' | 'warn'; messages: string[] } | null = null;
  private rawQuickBuildNotes: string = '';
  private showAddSubjectModal: boolean = false;
  private showAiImageModal: boolean = false;
  private showAuditModal: boolean = false;
  private auditFixItemId: string | null = null;
  private auditFixMode: 'auto_gen' | 'auto_find' | 'user_upload' = 'auto_gen';
  private auditFixQuery: string = '';
  private auditFixImageUrl: string = '';
  private auditFixSvgId: string = '';
  private auditFixPrompt: string = '';
  private newItemVisualMode: 'auto_gen' | 'auto_find' | 'user_upload' = 'auto_gen';
  private newItemSvgSceneId: string = '';
  private newItemPickerQuery: string = '';
  private expandedCardControlId: string | null = null;
  private cardPopoverTab: Record<string, 'none' | 'find' | 'upload'> = {};
  private cardGeneratingIds: Set<string> = new Set();
  private cardFindQuery: Record<string, string> = {};
  private cardFindFilter: Record<string, CuratedSceneFilter> = {};
  private cardUploadTab: Record<string, 'file' | 'prompt_url'> = {};
  private cardUploadPreviewUrl: Record<string, string> = {};
  private cardStatusNote: Record<string, string> = {};
  private cardInternetFilter: Record<string, 'all' | 'illustration' | 'photo' | 'svg'> = {};
  private cardInternetResults: Record<string, InternetImageResult[]> = {};
  private cardInternetLoading: Set<string> = new Set();
  private newItemInternetFilter: 'all' | 'illustration' | 'photo' | 'svg' = 'all';
  private newItemInternetResults: InternetImageResult[] = [];
  private newItemInternetLoading: boolean = false;
  private newItemInternetUrl: string = '';
  private auditFixInternetFilter: 'all' | 'illustration' | 'photo' | 'svg' = 'all';
  private auditFixInternetResults: InternetImageResult[] = [];
  private auditFixInternetLoading: boolean = false;
  private internetPopupTarget:
    | { kind: 'card'; itemId: string }
    | { kind: 'new_item' }
    | { kind: 'audit_fix' }
    | null = null;
  private internetPopupQuery: string = '';
  private internetPopupBaseWord: string = '';
  private internetPopupFilter: 'cartoon' | 'all' | 'photo' | 'svg' = 'cartoon';
  private internetPopupResults: InternetImageResult[] = [];
  private internetPopupLoading: boolean = false;
  private internetPopupOffset: number = 0;
  private internetPopupPasteUrl: string = '';
  private toastMessage: string | null = null;
  private toastTimer: number | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
    this.subjects = loadAllSubjects();
    this.savedPacks = loadSavedLessonPacks();
    this.activePack = loadActiveLessonPack();
    this.currentSubjectId = this.activePack.meta.subject || 'english';
    this.currentGrade = GRADES_LIST.includes(this.activePack.meta.grade_or_age)
      ? this.activePack.meta.grade_or_age
      : 'Lớp 4';
    this.jsonEditorText = JSON.stringify(this.activePack, null, 2);

    this.render();
  }

  private showToast(msg: string) {
    this.toastMessage = msg;
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    const toastEl = this.root.querySelector<HTMLElement>('#global-cartoon-toast');
    if (toastEl) {
      toastEl.textContent = msg;
      toastEl.classList.add('is-visible');
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastMessage = null;
      const el = this.root.querySelector<HTMLElement>('#global-cartoon-toast');
      el?.classList.remove('is-visible');
    }, 2600);
  }

  private getCurrentSubjectDef(): SubjectDefinition {
    return (
      this.subjects.find((s) => s.id === this.currentSubjectId) || {
        id: this.currentSubjectId,
        label: this.currentSubjectId.toUpperCase(),
        shortLabel: this.currentSubjectId,
        emoji: '📘',
        accentBg: '#FFD166',
        accentBorder: '#3B281E',
        badgeText: 'KẾT NỐI TRI THỨC',
        defaultVisualMode: 'ai_cartoon',
        sampleTextbooks: ['Kết nối tri thức với cuộc sống'],
        sampleBuckets: ['Nhóm A', 'Nhóm B']
      }
    );
  }

  private getStandardTextbookName(subjectId: string, grade: string): string {
    const gradeNum = grade.replace(/\D/g, '') || '6';
    if (subjectId === 'english') {
      return `Tiếng Anh ${gradeNum} - Global Success`;
    }
    if (subjectId === 'chemistry') {
      const n = Number(gradeNum);
      if (n <= 3) return `TN&XH ${n} - Kết nối tri thức với cuộc sống`;
      if (n <= 5) return `Khoa học ${n} - Kết nối tri thức với cuộc sống`;
      return `KHTN ${n} - Kết nối tri thức với cuộc sống`;
    }
    if (subjectId === 'math') {
      return `Toán ${gradeNum} - Kết nối tri thức với cuộc sống`;
    }
    const def = this.getCurrentSubjectDef();
    return `${def.shortLabel} ${gradeNum} - Kết nối tri thức với cuộc sống`;
  }

  private getPacksForSubjectAndGrade(subjectId: string, grade: string): LessonPack[] {
    return this.savedPacks.filter(
      (p) => p.meta.subject === subjectId && p.meta.grade_or_age === grade
    );
  }

  private ensureActivePackMatchesSubjectAndGrade(subjectId: string, grade: string) {
    const gradePacks = this.getPacksForSubjectAndGrade(subjectId, grade);
    if (
      this.activePack.meta.subject === subjectId &&
      this.activePack.meta.grade_or_age === grade
    ) {
      return;
    }

    if (gradePacks.length > 0) {
      this.activePack = JSON.parse(JSON.stringify(gradePacks[0]));
    } else {
      const gradeTopics = TOPIC_CATALOG.filter(
        (t) => t.subject === subjectId && t.grade_or_age === grade
      );
      if (gradeTopics.length > 0) {
        this.activePack = topicCatalogToLessonPack(gradeTopics[0]);
      } else {
        const subjDef = this.getCurrentSubjectDef();
        const textbook = this.getStandardTextbookName(subjectId, grade);
        this.activePack = {
          lesson_id: `${subjectId}_${grade.replace(/\s+/g, '')}_u1`,
          meta: {
            subject: subjectId,
            grade_or_age: grade,
            textbook,
            unit_or_topic: `Unit 1: Bài học ${subjDef.shortLabel} ${grade}`,
            theme_style: 'tactile-cartoon-2d'
          },
          items: [
            {
              id: `${subjectId}_1`,
              primary_label: `Khái niệm ${subjDef.shortLabel} 1`,
              secondary_label: 'Giải thích / Bản chất 1',
              detail_hint: `Thuộc nhóm ${subjDef.sampleBuckets[0] || 'Cơ bản'}.`,
              jar_bucket: subjDef.sampleBuckets[0] || 'Nhóm 1',
              pop_distractors: ['Phương án nhiễu 1', 'Phương án nhiễu 2', 'Phương án nhiễu 3'],
              visual: {
                mode: subjDef.defaultVisualMode,
                prompt: `2D cartoon icon for ${subjDef.shortLabel} concept 1`,
                fallback_emoji_or_badge: subjDef.emoji
              }
            },
            {
              id: `${subjectId}_2`,
              primary_label: `Khái niệm ${subjDef.shortLabel} 2`,
              secondary_label: 'Giải thích / Bản chất 2',
              detail_hint: `Thuộc nhóm ${subjDef.sampleBuckets[1] || 'Nâng cao'}.`,
              jar_bucket: subjDef.sampleBuckets[1] || 'Nhóm 2',
              pop_distractors: ['Nhiễu B1', 'Nhiễu B2', 'Nhiễu B3'],
              visual: {
                mode: subjDef.defaultVisualMode,
                prompt: `2D cartoon icon for ${subjDef.shortLabel} concept 2`,
                fallback_emoji_or_badge: '⭐'
              }
            }
          ],
          train_tracks: []
        };
        this.activePack.train_tracks = synthesizeTrainTracksFromItems(
          this.activePack.items,
          this.activePack.meta.unit_or_topic
        );
      }
    }
    saveActiveLessonPack(this.activePack);
    this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
  }

  // =========================================================================
  // EXPLICIT ACTION HANDLERS (Clean AST Call Graph for Noodles)
  // =========================================================================

  private getAvailableMinigames(): GameCardInfo[] {
    const isTime = isTimeLessonPack(this.activePack);
    return MINIGAME_CATALOG.filter((g) => !g.timeLessonOnly || isTime);
  }

  private getGamesForLearningMode(): GameCardInfo[] {
    const all = this.getAvailableMinigames();
    if (this.learningMode === 'mixed') return all;
    return all.filter((g) => g.skill === this.learningMode);
  }

  private handleSelectGrade(grade: string) {
    soundEngine.playPop();
    this.currentGrade = grade;
    this.ensureActivePackMatchesSubjectAndGrade(this.currentSubjectId, this.currentGrade);
    this.render();
  }

  private handleSelectSubject(subjectId: string) {
    soundEngine.playPop();
    this.currentSubjectId = subjectId;
    this.ensureActivePackMatchesSubjectAndGrade(this.currentSubjectId, this.currentGrade);
    this.currentStep = 'step_unit_editor';
    this.showLessonEditorPanel = false;
    this.render();
  }

  private handleSelectUnit(lessonId: string) {
    const found = this.savedPacks.find((p) => p.lesson_id === lessonId);
    if (!found) return;
    soundEngine.playPop();
    this.activePack = JSON.parse(JSON.stringify(found));
    this.currentSubjectId = this.activePack.meta.subject;
    if (GRADES_LIST.includes(this.activePack.meta.grade_or_age)) {
      this.currentGrade = this.activePack.meta.grade_or_age;
    }
    saveActiveLessonPack(this.activePack);
    this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
  }

  private handleLaunchGameFromUnit(lessonId: string) {
    this.handleSelectUnit(lessonId);
    this.currentStep = 'step_pick_game';
    this.render();
  }

  private handleDeleteUnit(lessonId: string) {
    const gradeUnits = this.getPacksForSubjectAndGrade(this.currentSubjectId, this.currentGrade);
    if (gradeUnits.length <= 1) {
      soundEngine.playSpringBounce();
      this.showToast('Cần giữ lại ít nhất 1 Unit trong khối lớp này!');
      return;
    }
    soundEngine.playSpringBounce();
    this.savedPacks = deleteLessonPack(lessonId);
    const remaining = this.getPacksForSubjectAndGrade(this.currentSubjectId, this.currentGrade);
    this.activePack = JSON.parse(JSON.stringify(remaining[0] || this.savedPacks[0]));
    saveActiveLessonPack(this.activePack);
    this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
    this.showToast('Đã xóa Unit khỏi danh sách.');
    this.render();
  }

  private handleLaunchMinigame(gameId: MinigameId) {
    soundEngine.playPop();
    this.activeMinigame = gameId;
    this.currentStep = 'step_play_game';
    this.render();
  }

  private removeItemFromActivePack(itemId: string) {
    if (this.activePack.items.length <= 2) {
      soundEngine.playSpringBounce();
      this.showToast('Bài học cần có ít nhất 2 mục kiến thức để chơi game!');
      return;
    }
    const item = this.activePack.items.find((i) => i.id === itemId);
    this.activePack.items = this.activePack.items.filter((i) => i.id !== itemId);
    this.activePack.train_tracks = synthesizeTrainTracksFromItems(
      this.activePack.items,
      this.activePack.meta.unit_or_topic
    );
    this.savedPacks = upsertLessonPack(this.activePack);
    this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
    soundEngine.playCardFlip();
    if (item) this.showToast(`Đã xóa "${item.primary_label}" khỏi bài học.`);
    this.render();
  }

  private toggleStarterItemInActivePack(item: LessonItem) {
    const existsIdx = this.activePack.items.findIndex(
      (i) => i.id === item.id || i.primary_label.toLowerCase() === item.primary_label.toLowerCase()
    );
    if (existsIdx >= 0) {
      this.removeItemFromActivePack(this.activePack.items[existsIdx].id);
    } else {
      this.activePack.items.push(JSON.parse(JSON.stringify(item)));
      this.activePack.train_tracks = synthesizeTrainTracksFromItems(
        this.activePack.items,
        this.activePack.meta.unit_or_topic
      );
      this.savedPacks = upsertLessonPack(this.activePack);
      this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
      soundEngine.playPop();
      this.showToast(`Đã thêm "${item.primary_label}" vào bài học!`);
      this.render();
    }
  }

  private handleCreateCustomItem(form: HTMLFormElement) {
    const fd = new FormData(form);
    const primary = String(fd.get('primary_label') || '').trim();
    const secondary = String(fd.get('secondary_label') || '').trim();
    const bucket = String(fd.get('jar_bucket') || '').trim();
    const badge = String(fd.get('badge') || '✨').trim();
    const customImageUrl = String(fd.get('image_url') || '').trim();
    const customSvgSceneId = String(fd.get('svg_scene_id') || '').trim();
    const visualSourceMode = String(fd.get('visual_source_mode') || 'auto_gen').trim();
    const customSceneDesc = String(fd.get('scene_desc') || '').trim();
    const distractorsRaw = String(fd.get('distractors') || '').trim();
    const hint = String(fd.get('detail_hint') || '').trim();

    const distractors = distractorsRaw
      .split(',')
      .map((d) => d.trim())
      .filter(Boolean);
    while (distractors.length < 3) {
      distractors.push(`${primary} (nhiễu ${distractors.length + 1})`);
    }

    let sourceType: VisualSourceType = 'svg_fallback';
    if (visualSourceMode === 'user_upload' && customImageUrl) {
      sourceType = 'uploaded';
    } else if (visualSourceMode === 'auto_find' && customImageUrl) {
      sourceType = 'searched_external';
    } else if (visualSourceMode === 'auto_find' && customSvgSceneId) {
      sourceType = 'searched';
    } else if (customImageUrl) {
      sourceType = 'generated';
    }

    const subjDef = this.getCurrentSubjectDef();
    const newItem: LessonItem = {
      id: `custom_${Date.now()}`,
      primary_label: primary,
      secondary_label: secondary,
      detail_hint: hint || `Thuộc nhóm ${bucket}.`,
      jar_bucket: bucket || 'Nhóm chung',
      pop_distractors: distractors.slice(0, 3),
      visual: {
        mode: subjDef.defaultVisualMode,
        prompt: buildUnifiedCartoonPrompt(primary, secondary, customSceneDesc, this.activePack.meta.subject),
        fallback_emoji_or_badge: badge,
        source_type: sourceType,
        kid_safe_verified: true,
        ...(customSvgSceneId ? { svg_scene_id: customSvgSceneId } : {}),
        ...(customImageUrl ? { image_url: customImageUrl } : {})
      }
    };
    if (customImageUrl) {
      setCachedCartoonImage(primary, customImageUrl, this.activePack.meta.subject);
    }

    this.newItemVisualMode = 'auto_gen';
    this.newItemSvgSceneId = '';
    this.newItemPickerQuery = '';

    this.activePack.items.push(newItem);
    this.activePack.train_tracks = synthesizeTrainTracksFromItems(
      this.activePack.items,
      this.activePack.meta.unit_or_topic
    );
    this.savedPacks = upsertLessonPack(this.activePack);
    this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
    soundEngine.playBubbleChime();
    this.showToast(`Đã thêm "${primary}" vào bài học!`);
    this.render();
  }

  private handleCreateCustomGrammar(form: HTMLFormElement) {
    const fd = new FormData(form);
    const title = String(fd.get('gp_title') || '').trim();
    const structure = String(fd.get('gp_structure') || '').trim();
    const exampleEn = String(fd.get('gp_example_en') || '').trim();
    const exampleVi = String(fd.get('gp_example_vi') || '').trim();
    const note = String(fd.get('gp_note') || '').trim();
    if (!title || !structure) return;

    const currentGrammar = [...getGrammarPointsForPack(this.activePack)];
    const newPoint: GrammarPoint = {
      id: `gp_custom_${Date.now()}`,
      title,
      structure,
      example_en: exampleEn || structure,
      example_vi: exampleVi || title,
      note: note || 'Cấu trúc ngữ pháp trọng tâm của bài.'
    };
    currentGrammar.push(newPoint);
    this.activePack.grammar_points = currentGrammar;
    this.savedPacks = upsertLessonPack(this.activePack);
    this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
    soundEngine.playBubbleChime();
    this.showToast(`Đã thêm cấu trúc ngữ pháp: "${title}"!`);
    this.render();
  }

  private handleQuickBuildJson() {
    const lines = this.rawQuickBuildNotes
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length < 2) {
      soundEngine.playSpringBounce();
      this.showToast('Vui lòng nhập ít nhất 2 dòng kiến thức!');
      return;
    }

    const subjDef = this.getCurrentSubjectDef();
    const items: LessonItem[] = lines.map((line, idx) => {
      const parts = line.split('|').map((p) => p.trim());
      const primary = parts[0] || `Mục #${idx + 1}`;
      const secondary = parts[1] || `Ý nghĩa của ${primary}`;
      const bucket = parts[2] || subjDef.sampleBuckets[idx % subjDef.sampleBuckets.length] || 'Nhóm chung';
      const hint = parts[3] || `"${primary}" (${secondary}) thuộc hũ [${bucket}].`;

      return {
        id: `gen_${Date.now()}_${idx + 1}`,
        primary_label: primary,
        secondary_label: secondary,
        detail_hint: hint,
        jar_bucket: bucket,
        pop_distractors: [`${primary}*`, `Nhiễu ${idx + 1}A`, `Nhiễu ${idx + 1}B`],
        visual: {
          mode: subjDef.defaultVisualMode,
          prompt: `2D tactile cartoon illustration of ${primary}`,
          fallback_emoji_or_badge: subjDef.emoji
        }
      };
    });

    items.forEach((it, idx) => {
      const others = items.filter((_, i) => i !== idx).map((x) => x.primary_label);
      if (others.length >= 2) {
        it.pop_distractors = [others[0], others[1], others[2] || `${it.primary_label}?`];
      }
    });

    const generatedPack: LessonPack = {
      lesson_id: `${this.currentSubjectId}_quick_${Date.now()}`,
      meta: {
        ...this.activePack.meta,
        subject: this.currentSubjectId,
        grade_or_age: this.currentGrade,
        textbook: this.getStandardTextbookName(this.currentSubjectId, this.currentGrade),
        theme_style: 'tactile-cartoon-2d'
      },
      items,
      train_tracks: synthesizeTrainTracksFromItems(items, this.activePack.meta.unit_or_topic)
    };

    this.activePack = generatedPack;
    this.savedPacks = upsertLessonPack(generatedPack);
    this.jsonEditorText = JSON.stringify(generatedPack, null, 2);
    this.showJsonAiModal = false;
    this.currentStep = 'step_unit_editor';
    soundEngine.playBubbleChime();
    this.showToast('Đã tạo bài học mới từ danh sách kiến thức!');
    this.render();
  }

  private handleValidateAndApplyJson() {
    const res = validateLessonPack(this.jsonEditorText);
    if (!res.valid || !res.pack) {
      soundEngine.playSpringBounce();
      this.jsonValidationMessage = { type: 'error', messages: res.errors };
      this.showToast('JSON chưa hợp lệ!');
      this.render();
      return;
    }

    this.activePack = res.pack;
    this.currentSubjectId = res.pack.meta.subject;
    if (GRADES_LIST.includes(res.pack.meta.grade_or_age)) {
      this.currentGrade = res.pack.meta.grade_or_age;
    }
    this.savedPacks = upsertLessonPack(res.pack);
    this.jsonEditorText = JSON.stringify(res.pack, null, 2);
    this.showJsonAiModal = false;
    this.currentStep = 'step_unit_editor';
    soundEngine.playBubbleChime();
    this.showToast('Đã nạp JSON bài học thành công!');
    this.render();
  }

  // =========================================================================
  // RENDER PIPELINE
  // =========================================================================

  private render() {
    if (this.unmountCurrentGame) {
      this.unmountCurrentGame();
      this.unmountCurrentGame = null;
    }

    const subjDef = this.getCurrentSubjectDef();
    const imgConfig = getImageGenConfig();
    const activeGameInfo =
      MINIGAME_CATALOG.find((g) => g.id === this.activeMinigame) || MINIGAME_CATALOG[0];

    const stepOrder: FlowStep[] = [
      'step_subject_grade',
      'step_unit_editor',
      'step_pick_game',
      'step_play_game'
    ];
    const currentStepIdx = stepOrder.indexOf(this.currentStep);

    this.root.innerHTML = `
      <div class="tactile-app-shell">
        <div id="global-cartoon-toast" class="cartoon-toast ${this.toastMessage ? 'is-visible' : ''}">
          ${escapeHtml(this.toastMessage || '')}
        </div>

        <!-- CLEAN MINIMAL HEADER + STEP BREADCRUMB -->
        <header class="clean-wizard-header">
          <a class="skip-link" href="#top">Chuyển tới nội dung chính</a>
          <div class="brand-compact" id="btn-home-brand" style="cursor:pointer;" title="Về bước chọn Môn & Lớp">
            <span class="brand-compact__logo" aria-hidden="true">H</span>
            <div class="brand-compact__text">
              <strong>Học Gì Chơi Nấy</strong>
              <small>SGK Lớp 1–9 • Global Success & Kết Nối Tri Thức</small>
            </div>
          </div>

          <!-- 4-Step Guided Stepper -->
          <nav class="wizard-stepper" aria-label="Tiến trình 4 bước">
            <button
              type="button"
              class="wizard-step-pill ${this.currentStep === 'step_subject_grade' ? 'is-current' : 'is-completed'}"
              data-goto-step="step_subject_grade"
            >
              <span class="wizard-step-pill__num">1</span>
              <span>🎓 ${escapeHtml(this.currentGrade)} • ${subjDef.emoji} ${escapeHtml(subjDef.shortLabel)}</span>
            </button>

            <span class="wizard-step-arrow">➜</span>

            <button
              type="button"
              class="wizard-step-pill ${
                this.currentStep === 'step_unit_editor'
                  ? 'is-current'
                  : currentStepIdx > 1
                  ? 'is-completed'
                  : ''
              }"
              data-goto-step="step_unit_editor"
            >
              <span class="wizard-step-pill__num">2</span>
              <span>📖 Chọn Bài Học (${this.activePack.items.length} mục)</span>
            </button>

            <span class="wizard-step-arrow">➜</span>

            <button
              type="button"
              class="wizard-step-pill ${
                this.currentStep === 'step_pick_game'
                  ? 'is-current'
                  : currentStepIdx > 2
                  ? 'is-completed'
                  : ''
              }"
              data-goto-step="step_pick_game"
            >
              <span class="wizard-step-pill__num">3</span>
              <span>🕹️ Chọn Trò Chơi</span>
            </button>

            ${
              this.currentStep === 'step_play_game'
                ? `
              <span class="wizard-step-arrow">➜</span>
              <button
                type="button"
                class="wizard-step-pill is-current"
                data-goto-step="step_play_game"
              >
                <span class="wizard-step-pill__num">4</span>
                <span>${activeGameInfo.icon} ${escapeHtml(activeGameInfo.title)}</span>
              </button>
            `
                : ''
            }
          </nav>

          <!-- Compact Right Utilities -->
          <div class="dock-utilities">
            <button
              type="button"
              class="tactile-icon-btn"
              id="btn-open-noodles-map"
              title="🍜 Noodles Codebase Call-Graph Visualizer (Sơ đồ Kiến trúc Code)"
            >
              🍜
            </button>
            <button
              type="button"
              class="tactile-icon-btn"
              id="btn-open-json-modal"
              title="Nhập / Xuất JSON & Trợ lý AI"
            >
              🤖
            </button>
            <button
              type="button"
              class="tactile-icon-btn ${imgConfig.enabled ? 'is-green' : ''}"
              id="btn-open-ai-img-config"
              title="${imgConfig.enabled ? 'AI Cartoon: Đang bật' : 'Chế độ: Offline Badge'}"
            >
              🎨
            </button>
            <button
              type="button"
              class="tactile-icon-btn ${soundEngine.isMuted() ? 'is-muted' : 'is-amber'}"
              id="btn-toggle-mute"
              title="${soundEngine.isMuted() ? 'Bật âm thanh' : 'Tắt âm thanh'}"
            >
              ${soundEngine.isMuted() ? '🔇' : '🔊'}
            </button>
          </div>
        </header>

        <!-- FOCUSED STEP VIEWPORT -->
        <main id="top" class="wizard-main" data-enter>
          ${this.renderCurrentStepScreen()}
        </main>

        <footer class="closing">
          <div class="closing__inner">
            <span><strong>Học Gì Chơi Nấy</strong> · Hệ thống 78 bài học mô phỏng SGK Lớp 1–9 (Global Success & Kết nối tri thức với cuộc sống).</span>
            <span>Kiến trúc kiểm định bởi <strong>Noodles Call-Graph</strong> & <strong>Taste-Skill 2.5</strong>.</span>
          </div>
        </footer>

        ${this.showAddSubjectModal ? this.renderAddSubjectModal() : ''}
        ${this.showAiImageModal ? this.renderAiImageModal() : ''}
        ${this.showAuditModal ? this.renderAuditModal() : ''}
        ${this.auditFixItemId ? this.renderAuditFixModal() : ''}
        ${this.internetPopupTarget ? this.renderInternetSearchPopup() : ''}
        ${this.showJsonAiModal ? this.renderJsonAiModal() : ''}
        ${this.showNoodlesModal ? this.renderArchitectureModal() : ''}
      </div>
    `;

    this.bindEvents();

    if (this.currentStep === 'step_unit_editor' && this.unitDetailTab === 'vocab') {
      void this.hydrateOnlineVocabImages();
    }

    if (this.currentStep === 'step_play_game') {
      this.mountActiveMinigame();
    }
  }

  private async hydrateOnlineVocabImages() {
    const slots = Array.from(this.root.querySelectorAll<HTMLElement>('[data-auto-fetch-item]'));
    const batchSize = 2;
    for (let i = 0; i < slots.length; i += batchSize) {
      if (i > 0) await new Promise((r) => setTimeout(r, 150));
      const chunk = slots.slice(i, i + batchSize);
      await Promise.all(
        chunk.map(async (slot) => {
          const itemId = slot.dataset.autoFetchItem;
          const item = this.activePack.items.find((x) => x.id === itemId);
          if (!item) return;
          const url = await resolveOnlineImageForItem(item, false);
          if (url && slot.isConnected) {
            slot.removeAttribute('data-auto-fetch-item');
            const fallbackSvg = renderCartoonScene(item, this.activePack.meta).replace(/"/g, '&quot;');
            slot.classList.add('is-loading');
            slot.innerHTML = `<img class="cartoon-asset-img" src="${escapeHtml(url)}" alt="${escapeHtml(
              item.primary_label
            )}" loading="lazy" onload="this.parentElement.classList.remove('is-loading'); this.classList.add('is-loaded');" onerror="this.parentElement.classList.remove('is-loading'); this.parentElement.innerHTML='${fallbackSvg}';" />`;
          }
        })
      );
    }
  }

  private renderCurrentStepScreen(): string {
    switch (this.currentStep) {
      case 'step_subject_grade':
        return this.renderStep1SubjectAndGrade();
      case 'step_unit_editor':
        return this.renderStep2UnitAndEditor();
      case 'step_pick_game':
        return this.renderStep3PickGame();
      case 'step_play_game':
        return this.renderStep4PlayGame();
    }
  }

  private renderStep1SubjectAndGrade(): string {
    return `
      <div class="wizard-screen">
        <div class="wizard-screen__title-box">
          
          <h2>Chào bạn! Hôm nay học gì nhỉ? 👋</h2>
        </div>

        <div class="step1-section">
          <h3 class="step1-section__heading">1. Bạn học lớp mấy?</h3>
          <div class="grades-cards-grid">
            ${GRADES_LIST.map((grade) => {
              const isSelected = grade === this.currentGrade;
              const totalUnitsInGrade = this.savedPacks.filter(
                (p) => p.meta.grade_or_age === grade
              ).length;
              return `
                <button
                  type="button"
                  class="grade-big-card ${isSelected ? 'is-selected' : ''}"
                  data-pick-grade="${escapeHtml(grade)}"
                >
                  <div class="grade-big-card__top">
                    <span class="grade-big-card__name">🎓 ${escapeHtml(grade)}</span>
                    <span class="grade-big-card__count">${totalUnitsInGrade} Unit</span>
                  </div>
                  
                  
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="step1-section">
          <h3 class="step1-section__heading">
            2. Chọn môn học
          </h3>
          <div class="subject-cards-grid">
            ${this.subjects
              .map((subj) => {
                const isSelected = subj.id === this.currentSubjectId;
                const unitCount = this.getPacksForSubjectAndGrade(subj.id, this.currentGrade).length;
                const tbName = this.getStandardTextbookName(subj.id, this.currentGrade);
                return `
                  <button
                    type="button"
                    class="subject-big-card ${isSelected ? 'is-selected' : ''}"
                    style="--subj-accent: ${subj.accentBg};"
                    data-pick-subject="${escapeHtml(subj.id)}"
                  >
                    <span class="subject-big-card__emoji">${subj.emoji}</span>
                    <div class="subject-big-card__info">
                      <div class="subject-big-card__title">${escapeHtml(subj.shortLabel)} • ${escapeHtml(
                  this.currentGrade
                )}</div>
                      <div class="subject-big-card__sub">📖 ${escapeHtml(tbName)} (${unitCount} Unit)</div>
                    </div>
                    <span class="subject-big-card__check">Vào bài ➜</span>
                  </button>
                `;
              })
              .join('')}

            <button
              type="button"
              class="subject-big-card subject-big-card--add"
              id="btn-open-add-subject"
            >
              <span class="subject-big-card__emoji">➕</span>
              <div class="subject-big-card__info">
                <div class="subject-big-card__title">Thêm Môn Mới</div>
                <div class="subject-big-card__sub">Vật lý, Sinh học, Lịch sử...</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private shortUnitTitle(title: string): { num: string; name: string } {
    const m = title.match(/^(Unit\s*\d+|Bài\s*\d+|Chủ đề\s*\d+)\s*[:\-–]\s*(.+)$/i);
    if (m) return { num: m[1].replace(/Unit\s*/i, ''), name: m[2] };
    return { num: '•', name: title };
  }

  private renderUnitHeroVisual(pack: LessonPack): string {
    const url = getTopicBannerIllustrationUrl(`${pack.lesson_id} ${pack.meta.unit_or_topic}`);
    const fallbackItem = pack.items[0];
    const fallbackSvg = fallbackItem ? renderCartoonItemVisual(fallbackItem) : '';
    if (!url) return `<div class="unit-hero__art">${fallbackSvg}</div>`;
    return `
      <div class="unit-hero__art">
        <img src="${url}" alt="" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
        <div style="display:none">${fallbackSvg}</div>
      </div>
    `;
  }

  private renderStep2UnitAndEditor(): string {
    const subjDef = this.getCurrentSubjectDef();
    const gradeUnits = this.getPacksForSubjectAndGrade(this.currentSubjectId, this.currentGrade);
    const matchingCatalogTopic = TOPIC_CATALOG.find((t) => t.topic_id === this.activePack.lesson_id);
    const existingBuckets = Array.from(
      new Set([...subjDef.sampleBuckets, ...this.activePack.items.map((i) => i.jar_bucket)])
    );
    const grammarList = getGrammarPointsForPack(this.activePack);
    const summary =
      this.activePack.meta.topic_summary_vi || matchingCatalogTopic?.description || '';
    const activeTitle = this.shortUnitTitle(this.activePack.meta.unit_or_topic);
    const editing = this.showLessonEditorPanel;

    return `
      <div class="wizard-screen">
        <div class="step-nav-bar">
          <button type="button" class="tactile-btn tactile-btn--cream" data-goto-step="step_subject_grade">⬅️ Đổi lớp / môn</button>
          <div class="step-nav-bar__center">
            <strong>🎓 ${escapeHtml(this.currentGrade)} · ${subjDef.emoji} ${escapeHtml(subjDef.shortLabel)}</strong>
          </div>
          <span></span>
        </div>

        <div class="study-layout">
          <aside class="unit-rail">
            <div class="unit-rail__head">
              <strong>📚 ${gradeUnits.length} bài</strong>
              <div class="unit-rail__tools">
                <button type="button" class="tactile-icon-btn" id="btn-create-blank-unit" title="Tạo bài mới">➕</button>
                <button type="button" class="tactile-icon-btn" id="btn-open-json-modal-2" title="Nhập JSON / AI">🤖</button>
              </div>
            </div>
            <div class="unit-rail__list">
              ${gradeUnits
                .map((u) => {
                  const t = this.shortUnitTitle(u.meta.unit_or_topic);
                  const sel = u.lesson_id === this.activePack.lesson_id;
                  return `
                    <button type="button" class="unit-rail__item ${sel ? 'is-selected' : ''}" data-select-unit-id="${escapeHtml(u.lesson_id)}">
                      <span class="unit-rail__num">${escapeHtml(t.num)}</span>
                      <span class="unit-rail__name">${escapeHtml(t.name)}</span>
                      ${isTimeLessonPack(u) ? '<span class="unit-rail__flag" title="Có game đồng hồ">⏰</span>' : ''}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </aside>

          <section class="study-main">
            <div class="unit-hero">
              ${this.renderUnitHeroVisual(this.activePack)}
              <div class="unit-hero__body">
                <span class="unit-hero__kicker">Unit ${escapeHtml(activeTitle.num)}</span>
                <h2 class="unit-hero__title">${escapeHtml(activeTitle.name)}</h2>
                ${summary ? `<p class="unit-hero__summary">${escapeHtml(summary)}</p>` : ''}
                <div class="unit-hero__stats">
                  <span>🔤 ${this.activePack.items.length} từ</span>
                  <span>🧩 ${grammarList.length} mẫu câu</span>
                </div>
                <button type="button" class="tactile-btn tactile-btn--green unit-hero__cta" data-goto-step="step_pick_game">🎮 Học bài này</button>
              </div>
            </div>

            <div class="study-tabs">
              <button type="button" class="study-tab ${this.unitDetailTab === 'vocab' ? 'is-active' : ''}" data-unit-tab="vocab">🔤 Từ vựng <em>${this.activePack.items.length}</em></button>
              <button type="button" class="study-tab ${this.unitDetailTab === 'grammar' ? 'is-active' : ''}" data-unit-tab="grammar">🧩 Ngữ pháp <em>${grammarList.length}</em></button>
              <button type="button" class="study-tab" id="btn-open-visual-audit" title="Kiểm tra & sửa hình ảnh chưa phù hợp hoặc lệch nghĩa">🛡️ Kiểm tra ảnh${
                this.activePack.items.filter((x) => !auditItemVisual(x, this.activePack.meta.subject).ok).length > 0
                  ? ` <em>${this.activePack.items.filter((x) => !auditItemVisual(x, this.activePack.meta.subject).ok).length}</em>`
                  : ''
              }</button>
              <button type="button" class="study-tab" id="btn-batch-gen-art" title="Tự động vẽ ảnh minh họa Cartoon 2D cho các từ chưa có ảnh">🎨 Vẽ ảnh cả bài</button>
              <button type="button" class="study-tab study-tab--edit ${editing ? 'is-active' : ''}" id="btn-toggle-editor-panel">✏️ ${editing ? 'Xong' : 'Sửa'}</button>
            </div>
            <div id="batch-art-progress" class="batch-art-progress" style="display:none;"></div>

            ${editing ? this.renderEditorDrawer(existingBuckets, subjDef.emoji, matchingCatalogTopic?.items || []) : ''}

            ${
              this.unitDetailTab === 'vocab'
                ? `
              <div class="vocab-card-grid">
                ${this.activePack.items
                  .map((item) => {
                    const isExpanded = this.expandedCardControlId === item.id;
                    const isGenBusy = this.cardGeneratingIds.has(item.id);
                    const phonetic = getPhoneticForItem(item.primary_label, this.activePack.meta.subject);
                    return `
                  <div class="vocab-card ${item.visual.audit_flagged ? 'is-audit-flagged' : ''} ${isExpanded ? 'is-controls-open' : ''}" title="${escapeHtml(item.detail_hint)}">
                    <div class="vocab-card__art">
                      ${item.visual.audit_flagged ? '<span class="vocab-card__flag-pill" title="Cần sửa ảnh">🚩</span>' : ''}
                      ${renderCartoonItemVisual(item, this.activePack.meta.subject)}
                      ${isGenBusy ? '<div class="vocab-card__spinner-overlay"><span class="vocab-card__spinner">⏳ Đang vẽ 2D...</span></div>' : ''}
                    </div>
                    <div class="vocab-card__word">
                      <strong>${escapeHtml(item.primary_label)}</strong>
                      <button type="button" class="tile-speak-btn" data-speak-text="${escapeHtml(item.primary_label)}" title="Nghe">🔊</button>
                    </div>
                    ${
                      phonetic
                        ? `<div class="vocab-card__phonetic">
                            <span class="vocab-card__ipa">${escapeHtml(phonetic.ipa)}</span>
                            <span class="vocab-card__vi-phonetic">(${escapeHtml(phonetic.vi)})</span>
                          </div>`
                        : ''
                    }
                    <div class="vocab-card__meaning">${escapeHtml(item.secondary_label)}</div>
                    <div class="vocab-card__footer-actions">
                      <button type="button" class="vocab-card__fix-toggle ${isExpanded ? 'is-active' : ''}" data-toggle-card-controls="${escapeHtml(item.id)}">
                        🛠️ ${isExpanded ? 'Đóng' : 'Sửa ảnh'}
                      </button>
                      <button type="button" class="vocab-card__reload-inline" data-reload-item-img="${escapeHtml(item.id)}" title="Đổi ảnh online khác">🔄</button>
                    </div>
                    ${isExpanded ? this.renderVocabCardInlineControls(item) : ''}
                    ${
                      editing
                        ? `<button type="button" class="vocab-card__remove" data-remove-item-id="${escapeHtml(item.id)}" title="Bỏ từ này">✖</button>`
                        : ''
                    }
                  </div>
                `;
                  })
                  .join('')}
              </div>
            `
                : `
              <div class="grammar-card-list">
                ${grammarList
                  .map(
                    (gp, i) => `
                  <div class="grammar-card">
                    <div class="grammar-card__num">${i + 1}</div>
                    <div class="grammar-card__body">
                      <h4>${escapeHtml(gp.title.replace(/^\d+\.\s*/, ''))}</h4>
                      <code class="grammar-card__formula">${escapeHtml(gp.structure)}</code>
                      <div class="grammar-card__example">
                        <button type="button" class="tile-speak-btn" data-speak-text="${escapeHtml(gp.example_en)}" title="Nghe">🔊</button>
                        <div>
                          <div class="grammar-card__en">${escapeHtml(gp.example_en)}</div>
                          <div class="grammar-card__vi">${escapeHtml(gp.example_vi)}</div>
                        </div>
                      </div>
                      <details class="grammar-card__note"><summary>💡 Lưu ý</summary>${escapeHtml(gp.note)}</details>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
            }
          </section>
        </div>
      </div>
    `;
  }

  private renderVocabCardInlineControls(item: LessonItem): string {
    const activePopover = this.cardPopoverTab[item.id] || 'none';
    const isBusy = this.cardGeneratingIds.has(item.id);
    const statusNote = this.cardStatusNote[item.id];
    const findQuery = this.cardFindQuery[item.id] ?? item.primary_label;
    const netFilter = this.cardInternetFilter[item.id] ?? 'all';
    const isNetLoading = this.cardInternetLoading.has(item.id);
    const netResults = this.cardInternetResults[item.id] || [];
    const findFilter = this.cardFindFilter[item.id] ?? 'all';
    const uploadTab = this.cardUploadTab[item.id] ?? 'file';
    const uploadPreview = this.cardUploadPreviewUrl[item.id] || '';
    const matches = searchCuratedSvgScenes(findQuery, findFilter).slice(0, 9);

    return `
      <div class="card-visual-drawer" data-card-drawer="${escapeHtml(item.id)}">
        <div class="card-visual-drawer__note">
          <span>Mô tả cảnh hiện tại:</span>
          <em>${escapeHtml((item.visual.prompt || item.primary_label).slice(0, 90))}${(item.visual.prompt || '').length > 90 ? '...' : ''}</em>
        </div>

        ${statusNote ? `<div class="card-visual-drawer__status">${escapeHtml(statusNote)}</div>` : ''}

        <div class="card-visual-bar">
          <button type="button" class="card-visual-btn card-visual-btn--gen" data-card-autogen="${escapeHtml(item.id)}" ${isBusy ? 'disabled' : ''}>
            ${isBusy ? '⏳ Đang sinh...' : '✨ Tự sinh'}
          </button>
          <button type="button" class="card-visual-btn card-visual-btn--find ${activePopover === 'find' ? 'is-open' : ''}" data-card-open-find="${escapeHtml(item.id)}">
            🔍 Tự tìm
          </button>
          <button type="button" class="card-visual-btn card-visual-btn--upload ${activePopover === 'upload' ? 'is-open' : ''}" data-card-open-upload="${escapeHtml(item.id)}">
            📎 Tự thêm
          </button>
        </div>

        ${
          activePopover === 'find'
            ? `
          <div class="card-popover card-popover--find">
            <div class="card-search-row">
              <input type="text" class="tactile-input" data-card-find-input="${escapeHtml(item.id)}" placeholder="Tìm ảnh trên toàn Internet (VD: library, cat, school)..." value="${escapeHtml(findQuery)}" />
              <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" data-card-run-websearch="${escapeHtml(item.id)}">🔍 Tìm</button>
            </div>
            <div class="card-filter-chips">
              <button type="button" class="card-filter-chip ${netFilter === 'all' ? 'is-active' : ''}" data-card-net-filter="${escapeHtml(item.id)}" data-net-val="all">🌐 Tất cả Internet</button>
              <button type="button" class="card-filter-chip ${netFilter === 'illustration' ? 'is-active' : ''}" data-card-net-filter="${escapeHtml(item.id)}" data-net-val="illustration">🎨 Minh họa</button>
              <button type="button" class="card-filter-chip ${netFilter === 'photo' ? 'is-active' : ''}" data-card-net-filter="${escapeHtml(item.id)}" data-net-val="photo">📸 Ảnh thực tế</button>
              <button type="button" class="card-filter-chip ${netFilter === 'svg' ? 'is-active' : ''}" data-card-net-filter="${escapeHtml(item.id)}" data-net-val="svg">✨ Cảnh 2D có sẵn</button>
            </div>
            ${
              netFilter === 'svg'
                ? `
              <div class="card-picker-grid">
                ${
                  matches.length
                    ? matches
                        .map(
                          (entry) => `
                    <div class="card-picker-item">
                      <div class="card-picker-item__svg">${entry.render()}</div>
                      <div class="card-picker-item__title">${escapeHtml(entry.title)}</div>
                      <button type="button" class="card-picker-item__btn" data-card-apply-svg="${escapeHtml(item.id)}" data-svg-id="${escapeHtml(entry.id)}">Dùng ảnh này</button>
                    </div>
                  `
                        )
                        .join('')
                    : '<div class="card-picker-empty">Không tìm thấy cảnh 2D có sẵn. Thử bấm "🌐 Tất cả Internet"!</div>'
                }
              </div>
            `
                : `
              <div class="card-picker-grid">
                ${
                  isNetLoading
                    ? '<div class="card-picker-empty">🌐 Đang tìm ảnh trên Internet (Openverse & Wikipedia)...</div>'
                    : netResults.length
                    ? netResults
                        .map(
                          (res) => `
                      <div class="card-picker-item">
                        <div class="card-picker-item__img-wrap">
                          <img src="${escapeHtml(res.thumbUrl)}" alt="${escapeHtml(res.title)}" loading="lazy" onerror="this.closest('.card-picker-item').style.display='none';" />
                          <span class="card-picker-item__src">${escapeHtml(res.source)}</span>
                        </div>
                        <div class="card-picker-item__title">${escapeHtml(res.title)}</div>
                        <button type="button" class="card-picker-item__btn" data-card-apply-webimg="${escapeHtml(item.id)}" data-img-url="${escapeHtml(res.url)}">Dùng ảnh này</button>
                      </div>
                    `
                        )
                        .join('')
                    : '<div class="card-picker-empty">Chưa có kết quả. Hãy bấm nút 🔍 Tìm hoặc đổi từ khóa tiếng Anh/Việt!</div>'
                }
              </div>
            `
            }
          </div>
        `
            : ''
        }

        ${
          activePopover === 'upload'
            ? `
          <div class="card-popover card-popover--upload">
            <div class="card-upload-tabs">
              <button type="button" class="card-upload-tab ${uploadTab === 'file' ? 'is-active' : ''}" data-card-upload-tab="${escapeHtml(item.id)}" data-tab-val="file">Tải ảnh lên</button>
              <button type="button" class="card-upload-tab ${uploadTab === 'prompt_url' ? 'is-active' : ''}" data-card-upload-tab="${escapeHtml(item.id)}" data-tab-val="prompt_url">Tùy chỉnh mô tả / Link</button>
            </div>

            ${
              uploadTab === 'file'
                ? `
              <div class="visual-dropzone card-dropzone" data-card-dropzone="${escapeHtml(item.id)}">
                <span>📁 Kéo thả PNG, JPG, WEBP hoặc chọn tệp</span>
                <input type="file" accept="image/png,image/jpeg,image/webp" class="tactile-input" data-card-file-input="${escapeHtml(item.id)}" />
              </div>
              ${
                uploadPreview
                  ? `
                <div class="card-upload-preview">
                  <img src="${escapeHtml(uploadPreview)}" alt="Preview" />
                </div>
                <button type="button" class="tactile-btn tactile-btn--green tactile-btn--sm" style="width:100%; min-height:40px; margin-top:6px;" data-card-save-upload="${escapeHtml(item.id)}">💾 Lưu vào từ này</button>
              `
                  : ''
              }
            `
                : `
              <div class="card-custom-prompt-box">
                <label>
                  <span>Mô tả cảnh 2D mới:</span>
                  <input type="text" class="tactile-input" data-card-custom-prompt="${escapeHtml(item.id)}" value="${escapeHtml(item.visual.prompt || '')}" />
                </label>
                <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" style="min-height:40px;" data-card-gen-custom-prompt="${escapeHtml(item.id)}">✨ Sinh theo mô tả mới</button>
                <label style="margin-top:4px;">
                  <span>Hoặc dán Link ảnh (URL):</span>
                  <input type="url" class="tactile-input" data-card-custom-url="${escapeHtml(item.id)}" placeholder="https://..." value="${escapeHtml(uploadPreview.startsWith('data:') ? '' : uploadPreview)}" />
                </label>
                ${
                  uploadPreview && !uploadPreview.startsWith('data:')
                    ? `
                  <div class="card-upload-preview">
                    <img src="${escapeHtml(uploadPreview)}" alt="URL Preview" onerror="this.alt='Link ảnh không hợp lệ hoặc bị chặn';" />
                  </div>
                  <button type="button" class="tactile-btn tactile-btn--green tactile-btn--sm" style="width:100%; min-height:40px;" data-card-save-upload="${escapeHtml(item.id)}">💾 Lưu link vào từ này</button>
                `
                    : ''
                }
              </div>
            `
            }
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  private renderEditorDrawer(existingBuckets: string[], emoji: string, starterItems: LessonItem[]): string {
    const pickerMatches = searchCuratedSvgScenes(this.newItemPickerQuery).slice(0, 12);
    const selectedSvgHtml = this.newItemSvgSceneId ? renderCartoonSceneById(this.newItemSvgSceneId) : null;

    return `
      <div class="lesson-editor-drawer">
        <div class="lesson-editor-drawer__grid">
          <div class="editor-subcard">
            <h4>➕ Thêm từ vựng</h4>
            <form id="form-add-custom-item" class="tactile-form-grid">
              <label><span>Từ / cụm từ*</span><input type="text" name="primary_label" required placeholder="library" class="tactile-input" /></label>
              <label><span>Nghĩa*</span><input type="text" name="secondary_label" required placeholder="thư viện" class="tactile-input" /></label>
              <label><span>Nhóm*</span>
                <input type="text" name="jar_bucket" list="bucket-suggestions" required value="${escapeHtml(existingBuckets[0] || 'Từ vựng')}" class="tactile-input" />
                <datalist id="bucket-suggestions">${existingBuckets.map((b) => `<option value="${escapeHtml(b)}"></option>`).join('')}</datalist>
              </label>
              <label><span>Emoji*</span><input type="text" name="badge" required value="${emoji}" class="tactile-input" /></label>
              <label class="full-span"><span>3 từ gây nhiễu (dấu phẩy)*</span><input type="text" name="distractors" required placeholder="bookshop, gym, park" class="tactile-input" /></label>
              <label class="full-span"><span>Câu ví dụ (trong "...")*</span><input type="text" name="detail_hint" required placeholder='"There is a big library in my school."' class="tactile-input" /></label>

              <div class="full-span vocab-art-gen-box">
                <input type="hidden" name="visual_source_mode" id="input-vocab-visual-mode" value="${this.newItemVisualMode}" />
                <input type="hidden" name="image_url" id="input-vocab-image-url" value="${escapeHtml(this.newItemInternetUrl)}" />
                <input type="hidden" name="svg_scene_id" id="input-vocab-svg-scene-id" value="${escapeHtml(this.newItemSvgSceneId)}" />

                <div class="visual-mode-tabs">
                  <button type="button" class="visual-mode-tab ${this.newItemVisualMode === 'auto_gen' ? 'is-active' : ''}" data-new-visual-mode="auto_gen">✨ Tự sinh</button>
                  <button type="button" class="visual-mode-tab ${this.newItemVisualMode === 'auto_find' ? 'is-active' : ''}" data-new-visual-mode="auto_find">🔍 Tự tìm</button>
                  <button type="button" class="visual-mode-tab ${this.newItemVisualMode === 'user_upload' ? 'is-active' : ''}" data-new-visual-mode="user_upload">📤 Tự thêm</button>
                </div>

                ${
                  this.newItemVisualMode === 'auto_gen'
                    ? `
                  <label class="full-span" style="margin-top:6px;">
                    <span>Mô tả cảnh vẽ 2D an toàn cho trẻ (tự mở rộng nếu để trống)</span>
                    <input type="text" name="scene_desc" id="input-vocab-scene-desc" placeholder="VD: a cozy school library with colorful bookshelves and a reading table" class="tactile-input" />
                  </label>
                  <div class="vocab-art-gen-box__actions" style="margin-top:6px;">
                    <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-gen-vocab-art">✨ Sinh ảnh Cartoon 2D</button>
                    <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-reload-vocab-art" style="display:none;">🔄 Đổi ảnh khác</button>
                  </div>
                  <div class="vocab-art-gen-box__preview" id="vocab-art-preview-slot" style="display:none;">
                    <img id="vocab-art-preview-img" alt="Preview" />
                    <div id="vocab-art-preview-svg" style="display:none;"></div>
                  </div>
                `
                    : ''
                }

                ${
                  this.newItemVisualMode === 'auto_find'
                    ? `
                  <div class="visual-picker-box">
                    <div class="card-search-row">
                      <input type="text" id="input-new-item-svg-search" class="tactile-input" placeholder="Tìm ảnh toàn Internet hoặc cảnh 2D (VD: library, apple, school)..." value="${escapeHtml(this.newItemPickerQuery)}" />
                      <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-new-item-websearch">🔍 Tìm Internet</button>
                    </div>
                    <div class="card-filter-chips">
                      <button type="button" class="card-filter-chip ${this.newItemInternetFilter === 'all' ? 'is-active' : ''}" data-new-net-filter="all">🌐 Tất cả Internet</button>
                      <button type="button" class="card-filter-chip ${this.newItemInternetFilter === 'illustration' ? 'is-active' : ''}" data-new-net-filter="illustration">🎨 Minh họa</button>
                      <button type="button" class="card-filter-chip ${this.newItemInternetFilter === 'photo' ? 'is-active' : ''}" data-new-net-filter="photo">📸 Ảnh thực tế</button>
                      <button type="button" class="card-filter-chip ${this.newItemInternetFilter === 'svg' ? 'is-active' : ''}" data-new-net-filter="svg">✨ Cảnh 2D có sẵn</button>
                    </div>
                    ${
                      this.newItemInternetFilter === 'svg'
                        ? `
                      <div class="visual-picker-grid">
                        ${pickerMatches
                          .map(
                            (entry) => `
                          <button type="button" class="visual-picker-tile ${this.newItemSvgSceneId === entry.id ? 'is-selected' : ''}" data-pick-new-svg="${escapeHtml(entry.id)}" title="${escapeHtml(entry.title)}">
                            <div class="visual-picker-tile__svg">${entry.render()}</div>
                            <span>${escapeHtml(entry.title)}</span>
                          </button>
                        `
                          )
                          .join('')}
                      </div>
                    `
                        : `
                      <div class="visual-picker-grid">
                        ${
                          this.newItemInternetLoading
                            ? '<div class="card-picker-empty">🌐 Đang tìm ảnh trên Internet (Openverse & Wikipedia)...</div>'
                            : this.newItemInternetResults.length
                            ? this.newItemInternetResults
                                .map(
                                  (res) => `
                              <button type="button" class="visual-picker-tile ${this.newItemInternetUrl === res.url ? 'is-selected' : ''}" data-pick-new-webimg="${escapeHtml(res.url)}" title="${escapeHtml(res.title)}">
                                <div class="card-picker-item__img-wrap">
                                  <img src="${escapeHtml(res.thumbUrl)}" alt="${escapeHtml(res.title)}" loading="lazy" onerror="this.closest('.visual-picker-tile').style.display='none';" />
                                  <span class="card-picker-item__src">${escapeHtml(res.source)}</span>
                                </div>
                                <span>${escapeHtml(res.title)}</span>
                              </button>
                            `
                                )
                                .join('')
                            : '<div class="card-picker-empty">Nhập từ khóa rồi bấm "🔍 Tìm Internet" để import nhanh!</div>'
                        }
                      </div>
                    `
                    }
                    ${
                      this.newItemInternetUrl
                        ? `<div class="vocab-art-gen-box__preview" style="display:block; margin-top:6px;"><img src="${escapeHtml(this.newItemInternetUrl)}" alt="Selected" style="max-height:140px; border-radius:10px; border:2px solid #3B281E;" /></div>`
                        : selectedSvgHtml
                        ? `<div class="vocab-art-gen-box__preview" style="display:block; margin-top:6px;"><div class="visual-picker-selected-preview">${selectedSvgHtml}</div></div>`
                        : ''
                    }
                  </div>
                `
                    : ''
                }

                ${
                  this.newItemVisualMode === 'user_upload'
                    ? `
                  <div class="visual-upload-box">
                    <div class="visual-dropzone" id="dropzone-vocab-upload">
                      <span>📁 Kéo thả ảnh (PNG, JPG, WEBP) vào đây hoặc chọn tệp</span>
                      <input type="file" id="input-vocab-file-upload" accept="image/png,image/jpeg,image/webp" class="tactile-input" />
                    </div>
                    <label style="margin-top:6px;">
                      <span>Hoặc dán link ảnh trực tiếp (URL):</span>
                      <input type="url" id="input-vocab-custom-url" placeholder="https://..." class="tactile-input" />
                    </label>
                    <label style="margin-top:6px;">
                      <span>Hoặc mô tả cảnh riêng:</span>
                      <input type="text" name="scene_desc" id="input-vocab-scene-desc" placeholder="Mô tả cảnh bạn muốn..." class="tactile-input" />
                    </label>
                    <div class="vocab-art-gen-box__preview" id="vocab-art-preview-slot" style="display:none;">
                      <img id="vocab-art-preview-img" alt="Preview" />
                    </div>
                  </div>
                `
                    : ''
                }
              </div>

              <div class="full-span form-actions-row"><button type="submit" class="tactile-btn tactile-btn--green tactile-btn--sm">➕ Thêm</button></div>
            </form>
          </div>
          <div class="editor-subcard">
            <h4>🧩 Thêm mẫu câu</h4>
            <form id="form-add-custom-grammar" class="tactile-form-grid">
              <label class="full-span"><span>Tên*</span><input type="text" name="gp_title" required placeholder="Hỏi vị trí trường" class="tactile-input" /></label>
              <label class="full-span"><span>Cấu trúc*</span><input type="text" name="gp_structure" required placeholder="Where's your school? ➜ It's in the ..." class="tactile-input" /></label>
              <label><span>Ví dụ*</span><input type="text" name="gp_example_en" required class="tactile-input" /></label>
              <label><span>Nghĩa*</span><input type="text" name="gp_example_vi" required class="tactile-input" /></label>
              <label class="full-span"><span>Lưu ý</span><input type="text" name="gp_note" class="tactile-input" /></label>
              <div class="full-span form-actions-row"><button type="submit" class="tactile-btn tactile-btn--amber tactile-btn--sm">➕ Thêm</button></div>
            </form>
            <div class="tactile-form-grid" style="margin-top:10px;">
              <label class="full-span"><span>Tên bài</span><input type="text" id="meta-unit-input" class="tactile-input" value="${escapeHtml(this.activePack.meta.unit_or_topic)}" /></label>
              <div class="full-span form-actions-row">
                <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-save-unit-meta">💾 Lưu</button>
                <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-clone-as-new-unit">📑 Nhân bản</button>
                <button type="button" class="tactile-btn tactile-btn--coral tactile-btn--sm" data-delete-unit-id="${escapeHtml(this.activePack.lesson_id)}">🗑️ Xóa bài</button>
              </div>
            </div>
          </div>
        </div>
        ${
          starterItems.length
            ? `<div class="starter-restore-box"><div class="starter-restore-box__chips">
              ${starterItems
                .map((st) => {
                  const inPack = this.activePack.items.some(
                    (x) => x.id === st.id || x.primary_label.toLowerCase() === st.primary_label.toLowerCase()
                  );
                  return `<button type="button" class="tactile-btn tactile-btn--sm ${inPack ? 'tactile-btn--green' : 'tactile-btn--cream'}" data-toggle-starter-id="${escapeHtml(st.id)}">${inPack ? '✅' : '➕'} ${escapeHtml(st.primary_label)}</button>`;
                })
                .join('')}
            </div></div>`
            : ''
        }
      </div>
    `;
  }

  private renderStep3PickGame(): string {
    const subjDef = this.getCurrentSubjectDef();
    const games = this.getGamesForLearningMode();
    const t = this.shortUnitTitle(this.activePack.meta.unit_or_topic);

    return `
      <div class="wizard-screen">
        <div class="step-nav-bar">
          <button type="button" class="tactile-btn tactile-btn--cream" data-goto-step="step_unit_editor">⬅️ Về bài học</button>
          <div class="step-nav-bar__center">
            <strong>${subjDef.emoji} Unit ${escapeHtml(t.num)} · ${escapeHtml(t.name)}</strong>
          </div>
          <span></span>
        </div>

        <h3 class="pick-heading">1. Bạn muốn luyện gì?</h3>
        <div class="mode-picker">
          ${LEARNING_MODES.map(
            (m) => `
            <button type="button" class="mode-card ${this.learningMode === m.id ? 'is-selected' : ''}" style="--mode-bg:${m.color}" data-learning-mode="${m.id}">
              <span class="mode-card__icon">${m.icon}</span>
              <span class="mode-card__title">${m.title}</span>
              <span class="mode-card__sub">${m.sub}</span>
            </button>
          `
          ).join('')}
        </div>

        <h3 class="pick-heading">2. Chọn trò chơi <em>(${games.length})</em></h3>
        <div class="game-tile-grid">
          ${games
            .map(
              (g) => `
            <button type="button" class="game-tile" style="--game-bg:${g.color}" data-launch-game="${g.id}">
              <span class="game-tile__icon">${g.icon}</span>
              <span class="game-tile__title">${escapeHtml(g.title)}</span>
              <span class="game-tile__tag">${g.skill === 'vocab' ? '🔤 Từ vựng' : '🧩 Ngữ pháp'}${g.timeLessonOnly ? ' · ⏰' : ''}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  private renderStep4PlayGame(): string {
    const subjDef = this.getCurrentSubjectDef();
    const availableGames = this.getAvailableMinigames();
    const activeGameInfo =
      availableGames.find((g) => g.id === this.activeMinigame) || availableGames[0];

    return `
      <div class="focused-game-wrapper">
        <div class="focused-game-topbar">
          <div class="focused-game-topbar__left">
            <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" data-goto-step="step_pick_game">
              ⬅️ Đổi Trò Chơi Khác (${availableGames.length} Game)
            </button>
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-edit-lesson-from-game">
              📖 Xem Từ vựng & Ngữ pháp bài này
            </button>
          </div>

          <div class="focused-game-topbar__title">
            <span>${activeGameInfo.icon} <strong>${escapeHtml(activeGameInfo.title)}</strong></span>
            <span class="focused-game-topbar__divider">•</span>
            <span>🎓 ${escapeHtml(this.currentGrade)} • ${subjDef.emoji} <b>${escapeHtml(
      this.activePack.meta.unit_or_topic
    )}</b></span>
          </div>
        </div>

        <div id="minigame-mount-point" class="minigame-mount-point"></div>
      </div>
    `;
  }

  private renderAuditModal(): string {
    const subj = this.activePack.meta.subject;
    const items = this.activePack.items;
    const issueCount = items.filter((it) => !auditItemVisual(it, subj).ok).length;

    return `
      <div class="cartoon-modal-backdrop" id="modal-visual-audit">
        <div class="cartoon-modal cartoon-modal--wide" style="max-width:960px; max-height:86vh; display:flex; flex-direction:column;">
          <div class="cartoon-modal__header">
            <div>
              <h3>🛡️ Kiểm Tra & Sửa Hình Ảnh (Child-Safe Visual Audit)</h3>
              <small style="font-weight:700; color:#6C5243;">
                Tổng ${items.length} thẻ • ${issueCount > 0 ? `${issueCount} thẻ cần kiểm tra/sửa` : 'Tất cả thẻ đều đạt chuẩn 2D an toàn cho trẻ em!'}
              </small>
            </div>
            <div style="display:flex; gap:8px;">
              <button type="button" class="tactile-btn tactile-btn--green tactile-btn--sm" id="btn-normalize-all-visuals">🧹 Chuẩn hóa tất cả sang 2D chuẩn</button>
              <button type="button" class="tactile-btn tactile-btn--coral tactile-btn--sm" id="btn-close-audit-modal">✖ Đóng</button>
            </div>
          </div>

          <div class="audit-item-list">
            ${items
              .map((item) => {
                const audit = auditItemVisual(item, subj);
                const statusBadge =
                  audit.status === 'flagged'
                    ? '<span class="audit-pill audit-pill--flagged">🚩 Cần sửa</span>'
                    : audit.status === 'needs_review'
                    ? '<span class="audit-pill audit-pill--warn">⚠️ Xem lại</span>'
                    : '<span class="audit-pill audit-pill--ok">✅ Đạt chuẩn</span>';

                return `
                  <div class="audit-item-row ${audit.ok ? '' : 'is-attention'}">
                    <div class="audit-item-row__thumb">
                      ${renderCartoonItemVisual(item, subj)}
                    </div>
                    <div class="audit-item-row__info">
                      <div class="audit-item-row__title">
                        <strong>${escapeHtml(item.primary_label)}</strong>
                        <span>— ${escapeHtml(item.secondary_label)}</span>
                        ${statusBadge}
                        <span class="audit-source-tag">${getVisualSourceLabel(item)}</span>
                      </div>
                      <div class="audit-item-row__reason">${escapeHtml(audit.reason)}</div>
                      <div class="audit-item-row__prompt" title="${escapeHtml(item.visual.prompt)}">
                        <b>Prompt:</b> ${escapeHtml(item.visual.prompt)}
                      </div>
                    </div>
                    <div class="audit-item-row__actions">
                      <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" data-toggle-flag-item="${escapeHtml(item.id)}">
                        ${item.visual.audit_flagged ? '✅ Bỏ cờ' : '🚩 Đánh dấu'}
                      </button>
                      <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" data-audit-fix-item="${escapeHtml(item.id)}">
                        🛠️ Sửa ảnh
                      </button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  private renderAuditFixModal(): string {
    const item = this.activePack.items.find((x) => x.id === this.auditFixItemId);
    if (!item) return '';
    const subj = this.activePack.meta.subject;
    const pickerMatches = searchCuratedSvgScenes(this.auditFixQuery).slice(0, 12);
    const previewItem: LessonItem = {
      ...item,
      visual: {
        ...item.visual,
        prompt: this.auditFixPrompt || item.visual.prompt,
        image_url:
          this.auditFixMode === 'auto_find' && this.auditFixSvgId
            ? undefined
            : this.auditFixImageUrl || undefined,
        svg_scene_id: this.auditFixMode === 'auto_find' ? this.auditFixSvgId || undefined : undefined,
        source_type:
          this.auditFixMode === 'user_upload'
            ? 'uploaded'
            : this.auditFixMode === 'auto_find'
            ? 'searched'
            : this.auditFixImageUrl
            ? 'generated'
            : 'svg_fallback'
      }
    };

    return `
      <div class="cartoon-modal-backdrop" id="modal-audit-fix" style="z-index: 1200;">
        <div class="cartoon-modal cartoon-modal--wide" style="max-width:780px;">
          <div class="cartoon-modal__header">
            <div>
              <h3>🛠️ Sửa Ảnh Minh Họa: "${escapeHtml(item.primary_label)}"</h3>
              <small style="font-weight:700; color:#6C5243;">Nghĩa: ${escapeHtml(item.secondary_label)}</small>
            </div>
            <button type="button" class="tactile-btn tactile-btn--coral tactile-btn--sm" id="btn-close-audit-fix-modal">✖ Đóng</button>
          </div>

          <div class="audit-fix-grid">
            <div class="audit-fix-preview-col">
              <div class="audit-fix-preview-box">
                ${renderCartoonItemVisual(previewItem, subj)}
              </div>
              <small style="display:block; margin-top:6px; color:#6C5243; font-weight:700;">Xem trước hiển thị trong thẻ & minigame</small>
            </div>

            <div class="audit-fix-controls-col">
              <div class="visual-mode-tabs">
                <button type="button" class="visual-mode-tab ${this.auditFixMode === 'auto_gen' ? 'is-active' : ''}" data-audit-mode="auto_gen">✨ Tự sinh</button>
                <button type="button" class="visual-mode-tab ${this.auditFixMode === 'auto_find' ? 'is-active' : ''}" data-audit-mode="auto_find">🔍 Tự tìm</button>
                <button type="button" class="visual-mode-tab ${this.auditFixMode === 'user_upload' ? 'is-active' : ''}" data-audit-mode="user_upload">📤 Tự thêm</button>
              </div>

              ${
                this.auditFixMode === 'auto_gen'
                  ? `
                <div style="margin-top:10px;">
                  <label class="tactile-label">
                    <span>Prompt cảnh 2D an toàn cho trẻ em:</span>
                    <textarea id="audit-fix-prompt-input" rows="3" class="tactile-textarea">${escapeHtml(this.auditFixPrompt)}</textarea>
                  </label>
                  <div class="form-actions-row" style="margin-top:8px;">
                    <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-audit-gen-ai">✨ Sinh ảnh AI mới</button>
                    <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-audit-use-svg">🎨 Dùng cảnh SVG 2D chuẩn</button>
                  </div>
                </div>
              `
                  : ''
              }

              ${
                this.auditFixMode === 'auto_find'
                  ? `
                <div class="visual-picker-box" style="margin-top:10px;">
                  <div class="card-search-row">
                    <input type="text" id="input-audit-svg-search" class="tactile-input" placeholder="Tìm ảnh toàn Internet hoặc cảnh 2D..." value="${escapeHtml(this.auditFixQuery)}" />
                    <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-audit-websearch">🔍 Tìm Internet</button>
                  </div>
                  <div class="card-filter-chips">
                    <button type="button" class="card-filter-chip ${this.auditFixInternetFilter === 'all' ? 'is-active' : ''}" data-audit-net-filter="all">🌐 Tất cả Internet</button>
                    <button type="button" class="card-filter-chip ${this.auditFixInternetFilter === 'illustration' ? 'is-active' : ''}" data-audit-net-filter="illustration">🎨 Minh họa</button>
                    <button type="button" class="card-filter-chip ${this.auditFixInternetFilter === 'photo' ? 'is-active' : ''}" data-audit-net-filter="photo">📸 Ảnh thực tế</button>
                    <button type="button" class="card-filter-chip ${this.auditFixInternetFilter === 'svg' ? 'is-active' : ''}" data-audit-net-filter="svg">✨ Cảnh 2D có sẵn</button>
                  </div>
                  ${
                    this.auditFixInternetFilter === 'svg'
                      ? `
                    <div class="visual-picker-grid">
                      ${pickerMatches
                        .map(
                          (entry) => `
                        <button type="button" class="visual-picker-tile ${this.auditFixSvgId === entry.id ? 'is-selected' : ''}" data-pick-audit-svg="${escapeHtml(entry.id)}" title="${escapeHtml(entry.title)}">
                          <div class="visual-picker-tile__svg">${entry.render()}</div>
                          <span>${escapeHtml(entry.title)}</span>
                        </button>
                      `
                        )
                        .join('')}
                    </div>
                  `
                      : `
                    <div class="visual-picker-grid">
                      ${
                        this.auditFixInternetLoading
                          ? '<div class="card-picker-empty">🌐 Đang tìm ảnh trên Internet (Openverse & Wikipedia)...</div>'
                          : this.auditFixInternetResults.length
                          ? this.auditFixInternetResults
                              .map(
                                (res) => `
                            <button type="button" class="visual-picker-tile ${this.auditFixImageUrl === res.url ? 'is-selected' : ''}" data-pick-audit-webimg="${escapeHtml(res.url)}" title="${escapeHtml(res.title)}">
                              <div class="card-picker-item__img-wrap">
                                <img src="${escapeHtml(res.thumbUrl)}" alt="${escapeHtml(res.title)}" loading="lazy" onerror="this.closest('.visual-picker-tile').style.display='none';" />
                                <span class="card-picker-item__src">${escapeHtml(res.source)}</span>
                              </div>
                              <span>${escapeHtml(res.title)}</span>
                            </button>
                          `
                              )
                              .join('')
                          : '<div class="card-picker-empty">Bấm "🔍 Tìm Internet" để tìm ảnh trên toàn mạng!</div>'
                      }
                    </div>
                  `
                  }
                </div>
              `
                  : ''
              }

              ${
                this.auditFixMode === 'user_upload'
                  ? `
                <div class="visual-upload-box" style="margin-top:10px;">
                  <div class="visual-dropzone" id="dropzone-audit-upload">
                    <span>📁 Kéo thả ảnh (PNG, JPG, WEBP) hoặc chọn tệp</span>
                    <input type="file" id="input-audit-file-upload" accept="image/png,image/jpeg,image/webp" class="tactile-input" />
                  </div>
                  <label style="margin-top:8px; display:block;">
                    <span>Hoặc dán link ảnh trực tiếp (URL):</span>
                    <input type="url" id="input-audit-custom-url" class="tactile-input" placeholder="https://..." value="${escapeHtml(this.auditFixImageUrl.startsWith('data:') ? '' : this.auditFixImageUrl)}" />
                  </label>
                </div>
              `
                  : ''
              }

              <div class="form-actions-row" style="margin-top:14px; justify-content:flex-end;">
                <button type="button" class="tactile-btn tactile-btn--green" id="btn-save-audit-fix">✅ Lưu & Xác nhận an toàn</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderInternetSearchPopup(): string {
    const q = this.internetPopupQuery;
    const filter = this.internetPopupFilter;
    const svgMatches = filter === 'svg' ? searchCuratedSvgScenes(q, 'all').slice(0, 16) : [];
    const contextChips = buildKidFriendlySearchChips(
      this.internetPopupBaseWord || q,
      this.activePack.meta.subject
    );
    const googleUrl = `https://www.google.com/search?tbm=isch&safe=active&q=${encodeURIComponent(
      q ? `${q} cartoon` : 'cute cartoon'
    )}`;

    return `
      <div class="cartoon-modal-backdrop" id="modal-internet-search" style="z-index: 1300;">
        <div class="cartoon-modal cartoon-modal--wide" style="max-width:820px; max-height:86vh; display:flex; flex-direction:column;">
          <div class="cartoon-modal__header">
            <div>
              <h3>🔍 Tự Tìm Ảnh Từ Nguồn Thứ 3 (An Toàn Cho Trẻ)</h3>
              <small style="font-weight:700; color:#6C5243;">Chỉ lưu link ảnh ngoài (không tải lên server). Nếu ảnh ngoài lỗi sẽ tự về SVG 2D.</small>
            </div>
            <button type="button" class="tactile-btn tactile-btn--coral tactile-btn--sm" id="btn-close-internet-popup">✖ Đóng</button>
          </div>

          <div class="popup-search-toolbar">
            <div class="card-search-row">
              <input type="text" id="input-popup-web-search" class="tactile-input" placeholder="Nhập từ khóa tiếng Anh hoặc tiếng Việt..." value="${escapeHtml(q)}" />
              <button type="button" class="tactile-btn tactile-btn--amber" id="btn-popup-web-search" style="min-height:42px;">🔍 Tìm ngay</button>
            </div>
            ${
              contextChips.length
                ? `<div class="card-filter-chips" style="margin-top:8px;">
                    <span style="font-size:11px; font-weight:800; color:#6C5243; align-self:center;">Gợi ý ngữ cảnh:</span>
                    ${contextChips
                      .map(
                        (chip) => `
                      <button type="button" class="card-filter-chip ${q.toLowerCase() === chip.query.toLowerCase() ? 'is-active' : ''}" data-popup-query-chip="${escapeHtml(chip.query)}">${escapeHtml(chip.label)}</button>
                    `
                      )
                      .join('')}
                  </div>`
                : ''
            }
            <div class="card-filter-chips" style="margin-top:6px;">
              <button type="button" class="card-filter-chip ${filter === 'cartoon' ? 'is-active' : ''}" data-popup-filter="cartoon">🎨 Hoạt hình / Minh họa</button>
              <button type="button" class="card-filter-chip ${filter === 'all' ? 'is-active' : ''}" data-popup-filter="all">🌐 Tất cả nguồn</button>
              <button type="button" class="card-filter-chip ${filter === 'photo' ? 'is-active' : ''}" data-popup-filter="photo">📸 Ảnh thực tế</button>
              <button type="button" class="card-filter-chip ${filter === 'svg' ? 'is-active' : ''}" data-popup-filter="svg">✨ Cảnh 2D có sẵn</button>
            </div>
          </div>

          <div class="popup-results-scroll">
            ${
              filter === 'svg'
                ? `
              <div class="popup-results-grid">
                ${
                  svgMatches.length
                    ? svgMatches
                        .map(
                          (entry) => `
                    <button type="button" class="popup-img-tile" data-popup-pick-svg="${escapeHtml(entry.id)}">
                      <div class="popup-img-tile__media">${entry.render()}</div>
                      <span class="popup-img-tile__label">${escapeHtml(entry.title)}</span>
                      <span class="popup-img-tile__cta">Dùng ảnh này</span>
                    </button>
                  `
                        )
                        .join('')
                    : '<div class="card-picker-empty">Không có cảnh 2D khớp. Hãy thử gợi ý ngữ cảnh hoặc tab "🎨 Hoạt hình / Minh họa"!</div>'
                }
              </div>
            `
                : `
              <div class="popup-results-grid">
                ${
                  this.internetPopupLoading && this.internetPopupResults.length === 0
                    ? '<div class="card-picker-empty">🌐 Đang tìm kiếm ảnh an toàn từ Openverse & Wikipedia...</div>'
                    : this.internetPopupResults.length
                    ? this.internetPopupResults
                        .map(
                          (res) => `
                      <button type="button" class="popup-img-tile" data-popup-pick-img="${escapeHtml(res.url)}" data-source-label="${escapeHtml(res.sourceLabel)}" data-attribution="${escapeHtml(res.attributionText)}" title="${escapeHtml(res.attributionText)}">
                        <div class="popup-img-tile__media">
                          <img src="${escapeHtml(res.thumbUrl)}" alt="${escapeHtml(res.title)}" loading="lazy" onerror="this.closest('.popup-img-tile').style.display='none';" />
                          <span class="card-picker-item__src">${escapeHtml(res.sourceLabel)}</span>
                        </div>
                        <span class="popup-img-tile__label">${escapeHtml(res.title)}</span>
                        <span class="popup-img-tile__cta">Dùng ảnh này</span>
                      </button>
                    `
                        )
                        .join('')
                    : '<div class="card-picker-empty">Chưa có kết quả phù hợp. Thử bấm các chip ngữ cảnh ở trên, hoặc dùng nhanh <b>✨ Tự sinh</b> / <b>📎 Tự thêm</b> bên dưới!</div>'
                }
              </div>
              ${
                this.internetPopupResults.length > 0
                  ? `<div style="text-align:center; margin-top:12px;">
                      <button type="button" class="tactile-btn tactile-btn--cream" id="btn-popup-load-more" ${this.internetPopupLoading ? 'disabled' : ''}>
                        ${this.internetPopupLoading ? '⏳ Đang tải thêm...' : '📥 Tải thêm ảnh khác'}
                      </button>
                    </div>`
                  : ''
              }
            `
            }
          </div>

          <div class="popup-paste-bar">
            <input type="url" id="input-popup-paste-url" class="tactile-input" placeholder="Hoặc dán trực tiếp link ảnh ngoài (https://...)..." value="${escapeHtml(this.internetPopupPasteUrl)}" />
            <button type="button" class="tactile-btn tactile-btn--green tactile-btn--sm" id="btn-popup-apply-paste" style="min-height:40px;">📎 Dùng link này</button>
            <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-popup-switch-autogen" style="min-height:40px;">✨ Tự sinh</button>
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-popup-switch-upload" style="min-height:40px;">📎 Tự thêm</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderArchitectureModal(): string {
    return `
      <div class="cartoon-modal-backdrop" id="modal-noodles-map">
        <div class="cartoon-modal cartoon-modal--wide" style="max-width:1100px; height:86vh; display:flex; flex-direction:column;">
          <div class="cartoon-modal__header">
            <div>
              <h3>🍜 Noodles Interactive Codebase Map (unslop-xyz/noodles)</h3>
              <small style="font-weight:700; color:#6C5243;">Sơ đồ luồng thực thi AST Call-Graph tương tác: Kéo để di chuyển, cuộn chuột để Zoom, bấm vào nút <b>[+]</b> để đi sâu vào sơ đồ nhánh con.</small>
            </div>
            <div style="display:flex; gap:8px;">
              <a href="./noodles/viewer.html" target="_blank" class="tactile-btn tactile-btn--amber tactile-btn--sm" style="text-decoration:none;">
                ↗ Mở Toàn Màn Hình
              </a>
              <button type="button" class="tactile-btn tactile-btn--coral tactile-btn--sm" id="btn-close-noodles-modal">✖ Đóng</button>
            </div>
          </div>
          <iframe
            src="./noodles/viewer.html"
            title="Noodles Interactive Call Graph Viewer"
            style="flex:1; width:100%; border:2.5px solid #3B281E; border-radius:14px; background:#FFFDF7;"
          ></iframe>
        </div>
      </div>
    `;
  }

  private renderJsonAiModal(): string {
    const aiPrompt = buildAISystemPrompt(
      this.activePack.meta.subject,
      this.activePack.meta.grade_or_age,
      this.activePack.meta.textbook,
      this.activePack.meta.unit_or_topic,
      this.rawQuickBuildNotes
    );

    return `
      <div class="cartoon-modal-backdrop" id="modal-json-ai">
        <div class="cartoon-modal cartoon-modal--wide">
          <div class="cartoon-modal__header">
            <h3>🤖 Nhập / Xuất JSON & Sinh Giáo Án Tự Động</h3>
            <button type="button" class="tactile-btn tactile-btn--coral tactile-btn--sm" id="btn-close-json-modal">✖ Đóng</button>
          </div>

          <div class="studio-split-grid">
            <div class="quick-builder-box">
              <label class="tactile-label">
                <span>⚡ 1. Nhập nhanh danh sách kiến thức (Mỗi dòng: <code>Khái niệm | Ý nghĩa | Nhóm Hũ | Gợi ý</code>):</span>
                <textarea
                  id="quick-raw-notes"
                  class="tactile-textarea"
                  rows="4"
                  placeholder="artisan | nghệ nhân thủ công | Danh từ | Người làm đồ thủ công bằng tay
preserve | bảo tồn | Động từ | Giữ gìn di sản văn hóa"
                >${escapeHtml(this.rawQuickBuildNotes)}</textarea>
              </label>
              <div class="form-actions-row">
                <button type="button" class="tactile-btn tactile-btn--green tactile-btn--sm" id="btn-instant-build-json">
                  ✨ Tạo Bài Học Từ Danh Sách Trên
                </button>
                <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-copy-ai-prompt">
                  📋 Copy System Prompt cho ChatGPT/Gemini
                </button>
              </div>
              <textarea class="tactile-textarea tactile-textarea--mono" rows="5" readonly id="ai-system-prompt-textarea" style="margin-top:8px;">${escapeHtml(
                aiPrompt
              )}</textarea>
            </div>

            <div class="quick-builder-box">
              <div class="ai-prompt-box__header">
                <strong>🧬 2. Dán hoặc Sửa Unified JSON Schema:</strong>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-export-active-json">
                    📤 Xuất .JSON
                  </button>
                  <label class="tactile-btn tactile-btn--cream tactile-btn--sm" style="cursor:pointer;">
                    📥 Nhập File .JSON
                    <input type="file" id="input-import-json-file" accept=".json,application/json" style="display:none;" />
                  </label>
                </div>
              </div>

              ${
                this.jsonValidationMessage
                  ? `
                <div class="pedagogy-banner ${
                  this.jsonValidationMessage.type === 'ok'
                    ? 'pedagogy-banner--success'
                    : 'pedagogy-banner--hint'
                }">
                  <div class="pedagogy-banner__text">
                    ${this.jsonValidationMessage.messages
                      .map((m) => `<div>• ${escapeHtml(m)}</div>`)
                      .join('')}
                  </div>
                </div>
              `
                  : ''
              }

              <textarea
                id="json-schema-editor"
                class="tactile-textarea tactile-textarea--mono"
                rows="8"
                spellcheck="false"
              >${escapeHtml(this.jsonEditorText)}</textarea>

              <div class="form-actions-row">
                <button type="button" class="tactile-btn tactile-btn--green tactile-btn--sm" id="btn-validate-and-apply-json">
                  ✅ Kiểm Định & Nạp JSON Này
                </button>
                <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-reset-starter-packs">
                  🔄 Khôi Phục Toàn Bộ ${this.savedPacks.length} Unit Mẫu Lớp 1–9
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderAddSubjectModal(): string {
    return `
      <div class="cartoon-modal-backdrop" id="modal-add-subject">
        <div class="cartoon-modal">
          <div class="cartoon-modal__header">
            <h3>➕ Mở Rộng Thêm Môn Học Mới</h3>
            <button type="button" class="tactile-btn tactile-btn--coral tactile-btn--sm" id="btn-close-subject-modal">✖</button>
          </div>
          <p>Môn học mới (Vật lý, Sinh học, Lịch sử, Địa lý...) dùng chung cấu trúc bài học và chơi được cả 7 trò chơi.</p>
          <form id="form-create-subject" class="tactile-form-grid">
            <label>
              <span>Mã môn (id không dấu)*</span>
              <input type="text" name="id" required placeholder="VD: physics / biology / history" class="tactile-input" />
            </label>
            <label>
              <span>Tên hiển thị (shortLabel)*</span>
              <input type="text" name="shortLabel" required placeholder="VD: Vật lý / Sinh học / Lịch sử" class="tactile-input" />
            </label>
            <label>
              <span>Biểu tượng Emoji*</span>
              <input type="text" name="emoji" required value="⚡" class="tactile-input" />
            </label>
            <label>
              <span>Chế độ thẻ Visual mặc định</span>
              <select name="visualMode" class="tactile-select">
                <option value="ai_cartoon">🎨 Minh họa 2D (ai_cartoon)</option>
                <option value="formula_card">🧪 Thẻ Công thức (formula_card)</option>
                <option value="math_visual">📐 Biểu thức Toán/Lý (math_visual)</option>
              </select>
            </label>
            <label class="full-span">
              <span>Các Hũ Phân Loại mẫu (cách nhau bằng dấu phẩy)*</span>
              <input type="text" name="buckets" required value="Định luật, Công thức, Đơn vị đo" class="tactile-input" />
            </label>
            <div class="full-span form-actions-row">
              <button type="submit" class="tactile-btn tactile-btn--green tactile-btn--sm">🚀 Tạo Môn Học Mới</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  private renderAiImageModal(): string {
    const cfg = getImageGenConfig();
    return `
      <div class="cartoon-modal-backdrop" id="modal-ai-image">
        <div class="cartoon-modal">
          <div class="cartoon-modal__header">
            <h3>🎨 Cấu Hình Minh Họa AI Cartoon & Offline Badge</h3>
            <button type="button" class="tactile-btn tactile-btn--coral tactile-btn--sm" id="btn-close-ai-modal">✖</button>
          </div>
          <p>Chế độ Offline hiển thị ký hiệu công thức & Emoji sắc nét tức thì; chế độ AI gọi hook sinh ảnh hoạt hình 2D.</p>
          <form id="form-ai-img-config" class="tactile-form-grid">
            <label class="full-span">
              <span>Chế độ hiển thị hình ảnh:</span>
              <select name="provider" class="tactile-select">
                <option value="offline_svg" ${!cfg.enabled || cfg.provider === 'offline_svg' ? 'selected' : ''}>
                  🛡️ Offline Tactile Badge & Formula Card (Nhanh & Sắc nét nhất)
                </option>
                <option value="pollinations" ${cfg.enabled && cfg.provider === 'pollinations' ? 'selected' : ''}>
                  🎨 Sinh ảnh AI tự động theo Prompt (Pollinations AI Hook)
                </option>
                <option value="custom_endpoint" ${cfg.enabled && cfg.provider === 'custom_endpoint' ? 'selected' : ''}>
                  🔑 Custom Image API Endpoint
                </option>
              </select>
            </label>
            <label class="full-span">
              <span>Custom Endpoint URL:</span>
              <input type="text" name="endpointUrl" value="${escapeHtml(cfg.endpointUrl || '')}" class="tactile-input" />
            </label>
            <label class="full-span">
              <span>API Key (Tùy chọn):</span>
              <input type="password" name="apiKey" value="${escapeHtml(cfg.apiKey || '')}" class="tactile-input" />
            </label>
            <div class="full-span form-actions-row">
              <button type="submit" class="tactile-btn tactile-btn--green tactile-btn--sm">💾 Lưu Cấu Hình</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  private mountActiveMinigame() {
    const mountEl = this.root.querySelector<HTMLElement>('#minigame-mount-point');
    if (!mountEl) return;

    if (this.unmountCurrentGame) {
      this.unmountCurrentGame();
      this.unmountCurrentGame = null;
    }

    // If activeMinigame is clock_time on a non-time lesson, fallback to picture_sentence
    if (this.activeMinigame === 'clock_time' && !isTimeLessonPack(this.activePack)) {
      this.activeMinigame = 'picture_sentence';
    }

    switch (this.activeMinigame) {
      case 'picture_sentence':
        this.unmountCurrentGame = mountPictureSentenceGame(mountEl, this.activePack);
        break;
      case 'clock_time':
        this.unmountCurrentGame = mountClockTimeGame(mountEl, this.activePack);
        break;
      case 'flip_match':
        this.unmountCurrentGame = mountFlipMatchGame(mountEl, this.activePack);
        break;
      case 'concept_pop':
        this.unmountCurrentGame = mountConceptPopGame(mountEl, this.activePack);
        break;
      case 'sorting_jars':
        this.unmountCurrentGame = mountSortingJarsGame(mountEl, this.activePack);
        break;
      case 'chain_train':
        this.unmountCurrentGame = mountChainTrainGame(mountEl, this.activePack);
        break;
      case 'word_typer':
        this.unmountCurrentGame = mountWordTyperGame(mountEl, this.activePack);
        break;
      case 'whack_mole':
        this.unmountCurrentGame = mountWhackMoleGame(mountEl, this.activePack);
        break;
      case 'balance_scale':
        this.unmountCurrentGame = mountBalanceScaleGame(mountEl, this.activePack);
        break;
    }
  }

  private bindEvents() {
    this.root.querySelector('#btn-home-brand')?.addEventListener('click', () => {
      soundEngine.playCardFlip();
      this.currentStep = 'step_subject_grade';
      this.render();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-goto-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetStep = btn.dataset.gotoStep as FlowStep;
        if (targetStep) {
          soundEngine.playCardFlip();
          this.currentStep = targetStep;
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-pick-subject]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.pickSubject;
        if (sid) this.handleSelectSubject(sid);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-pick-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gr = btn.dataset.pickGrade;
        if (gr) this.handleSelectGrade(gr);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-select-unit-id]').forEach((card) => {
      card.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.closest('[data-play-unit-id]') || target.closest('[data-delete-unit-id]')) return;
        const uid = card.dataset.selectUnitId;
        if (uid && uid !== this.activePack.lesson_id) {
          this.handleSelectUnit(uid);
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-play-unit-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.dataset.playUnitId;
        if (uid) this.handleLaunchGameFromUnit(uid);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-delete-unit-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.dataset.deleteUnitId;
        if (uid) this.handleDeleteUnit(uid);
      });
    });

    this.root.querySelector('#btn-toggle-editor-panel')?.addEventListener('click', () => {
      soundEngine.playCardFlip();
      this.showLessonEditorPanel = !this.showLessonEditorPanel;
      this.render();
    });

    this.root.querySelector('#btn-create-blank-unit')?.addEventListener('click', () => {
      soundEngine.playPop();
      const gradeUnits = this.getPacksForSubjectAndGrade(this.currentSubjectId, this.currentGrade);
      const nextNum = gradeUnits.length + 1;
      const newPack: LessonPack = {
        lesson_id: `${this.currentSubjectId}_${Date.now()}`,
        meta: {
          subject: this.currentSubjectId,
          grade_or_age: this.currentGrade,
          textbook: this.getStandardTextbookName(this.currentSubjectId, this.currentGrade),
          unit_or_topic: `Unit ${nextNum}: Bài học tự soạn (${this.currentGrade})`,
          theme_style: 'tactile-cartoon-2d'
        },
        items: JSON.parse(JSON.stringify(this.activePack.items.slice(0, 3))),
        train_tracks: []
      };
      newPack.train_tracks = synthesizeTrainTracksFromItems(
        newPack.items,
        newPack.meta.unit_or_topic
      );
      this.activePack = newPack;
      this.savedPacks = upsertLessonPack(newPack);
      this.showLessonEditorPanel = true;
      this.showToast(`Đã tạo "${newPack.meta.unit_or_topic}"!`);
      this.render();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-remove-item-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const itemId = btn.dataset.removeItemId;
        if (itemId) this.removeItemFromActivePack(itemId);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-toggle-starter-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stId = btn.dataset.toggleStarterId;
        const catalogTopic = TOPIC_CATALOG.find((t) => t.topic_id === this.activePack.lesson_id);
        const item = catalogTopic?.items.find((i) => i.id === stId);
        if (item) this.toggleStarterItemInActivePack(item);
      });
    });

    this.root.querySelector<HTMLFormElement>('#form-add-custom-item')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleCreateCustomItem(e.currentTarget as HTMLFormElement);
    });

    const readImageFileAsDataUrl = (file: File): Promise<string> =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh'));
        reader.onload = () => {
          const rawUrl = String(reader.result || '');
          const img = new Image();
          img.onload = () => {
            const maxW = 480;
            const scale = img.width > maxW ? maxW / img.width : 1;
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              resolve(rawUrl);
              return;
            }
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/webp', 0.85));
          };
          img.onerror = () => resolve(rawUrl);
          img.src = rawUrl;
        };
        reader.readAsDataURL(file);
      });

    // 3-Way Visual Mode Switcher in Add New Word form
    this.root.querySelectorAll<HTMLButtonElement>('[data-new-visual-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.newVisualMode as 'auto_gen' | 'auto_find' | 'user_upload';
        if (mode) {
          this.newItemVisualMode = mode;
          soundEngine.playPop();
          if (mode === 'auto_find') {
            const typed =
              this.root
                .querySelector<HTMLInputElement>('#form-add-custom-item input[name="primary_label"]')
                ?.value.trim() || this.newItemPickerQuery;
            openInternetPopup({ kind: 'new_item' }, typed);
          } else {
            this.render();
          }
        }
      });
    });

    const runNewItemWebSearch = async () => {
      const qInput = this.root.querySelector<HTMLInputElement>('#input-new-item-svg-search')?.value.trim();
      const primaryInput = this.root
        .querySelector<HTMLInputElement>('#form-add-custom-item input[name="primary_label"]')
        ?.value.trim();
      const q = qInput || primaryInput || '';
      if (!q) {
        this.showToast('Hãy nhập từ khóa tìm kiếm!');
        return;
      }
      this.newItemPickerQuery = q;
      this.newItemInternetLoading = true;
      this.render();
      const filter: InternetSearchFilter =
        this.newItemInternetFilter === 'svg'
          ? 'all'
          : this.newItemInternetFilter === 'illustration'
          ? 'cartoon'
          : this.newItemInternetFilter;
      this.newItemInternetResults = await searchInternetImages(q, filter);
      this.newItemInternetLoading = false;
      this.render();
    };

    this.root.querySelector('#btn-new-item-websearch')?.addEventListener('click', () => {
      void runNewItemWebSearch();
    });

    this.root.querySelector<HTMLInputElement>('#input-new-item-svg-search')?.addEventListener('input', (e) => {
      this.newItemPickerQuery = (e.currentTarget as HTMLInputElement).value;
      if (this.newItemInternetFilter === 'svg') {
        this.render();
        const input = this.root.querySelector<HTMLInputElement>('#input-new-item-svg-search');
        if (input) {
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        }
      }
    });

    this.root.querySelector<HTMLInputElement>('#input-new-item-svg-search')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        void runNewItemWebSearch();
      }
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-new-net-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = (btn.dataset.newNetFilter || 'all') as 'all' | 'illustration' | 'photo' | 'svg';
        this.newItemInternetFilter = val;
        soundEngine.playPop();
        if (val !== 'svg' && (this.newItemPickerQuery || '').trim()) {
          void runNewItemWebSearch();
        } else {
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-pick-new-webimg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.newItemInternetUrl = btn.dataset.pickNewWebimg || '';
        this.newItemSvgSceneId = '';
        soundEngine.playBubbleChime();
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-pick-new-svg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const svgId = btn.dataset.pickNewSvg || '';
        this.newItemSvgSceneId = svgId;
        this.newItemInternetUrl = '';
        soundEngine.playBubbleChime();
        this.render();
      });
    });

    const handleNewItemUploadFile = async (file: File) => {
      if (!file.type.startsWith('image/')) {
        this.showToast('Vui lòng chọn file ảnh PNG, JPG hoặc WEBP!');
        return;
      }
      try {
        const dataUrl = await readImageFileAsDataUrl(file);
        const hiddenInput = this.root.querySelector<HTMLInputElement>('#input-vocab-image-url');
        const previewSlot = this.root.querySelector<HTMLElement>('#vocab-art-preview-slot');
        const previewImg = this.root.querySelector<HTMLImageElement>('#vocab-art-preview-img');
        if (hiddenInput) hiddenInput.value = dataUrl;
        if (previewImg) previewImg.src = dataUrl;
        if (previewSlot) previewSlot.style.display = 'block';
        soundEngine.playBubbleChime();
        this.showToast('Đã tải ảnh lên thành công!');
      } catch {
        this.showToast('Không thể đọc file ảnh này.');
      }
    };

    this.root.querySelector<HTMLInputElement>('#input-vocab-file-upload')?.addEventListener('change', (e) => {
      const file = (e.currentTarget as HTMLInputElement).files?.[0];
      if (file) void handleNewItemUploadFile(file);
    });

    const dropzoneNew = this.root.querySelector<HTMLElement>('#dropzone-vocab-upload');
    if (dropzoneNew) {
      dropzoneNew.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzoneNew.classList.add('is-dragover');
      });
      dropzoneNew.addEventListener('dragleave', () => dropzoneNew.classList.remove('is-dragover'));
      dropzoneNew.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzoneNew.classList.remove('is-dragover');
        const file = e.dataTransfer?.files?.[0];
        if (file) void handleNewItemUploadFile(file);
      });
    }

    this.root.querySelector<HTMLInputElement>('#input-vocab-custom-url')?.addEventListener('input', (e) => {
      const url = (e.currentTarget as HTMLInputElement).value.trim();
      const hiddenInput = this.root.querySelector<HTMLInputElement>('#input-vocab-image-url');
      const previewSlot = this.root.querySelector<HTMLElement>('#vocab-art-preview-slot');
      const previewImg = this.root.querySelector<HTMLImageElement>('#vocab-art-preview-img');
      if (hiddenInput) hiddenInput.value = url;
      if (previewImg && url) previewImg.src = url;
      if (previewSlot) previewSlot.style.display = url ? 'block' : 'none';
    });

    const triggerVocabArtGen = () => {
      const form = this.root.querySelector<HTMLFormElement>('#form-add-custom-item');
      if (!form) return;
      const primary = (form.querySelector<HTMLInputElement>('input[name="primary_label"]')?.value || '').trim();
      const secondary = (form.querySelector<HTMLInputElement>('input[name="secondary_label"]')?.value || '').trim();
      const sceneDesc = (form.querySelector<HTMLInputElement>('#input-vocab-scene-desc')?.value || '').trim();
      const subjectDesc = sceneDesc || (primary ? `${primary}${secondary ? ` (${secondary})` : ''}` : secondary);
      if (!subjectDesc) {
        soundEngine.playSpringBounce();
        this.showToast('Hãy nhập Từ / cụm từ trước khi sinh ảnh!');
        return;
      }
      const prompt = buildUnifiedCartoonPrompt(
        primary || subjectDesc,
        secondary,
        sceneDesc,
        this.activePack.meta.subject
      );
      const url = generateSeededCartoonUrl(prompt);
      const hiddenInput = form.querySelector<HTMLInputElement>('#input-vocab-image-url');
      const previewSlot = form.querySelector<HTMLElement>('#vocab-art-preview-slot');
      const previewImg = form.querySelector<HTMLImageElement>('#vocab-art-preview-img');
      const previewSvg = form.querySelector<HTMLElement>('#vocab-art-preview-svg');
      const reloadBtn = form.querySelector<HTMLButtonElement>('#btn-reload-vocab-art');
      if (hiddenInput) hiddenInput.value = url;
      if (previewSvg) previewSvg.style.display = 'none';
      if (previewImg) {
        previewImg.style.display = 'block';
        previewImg.onerror = () => {
          // Automatic Zero-Quota SVG Fallback if AI endpoint is offline or rate-limited
          if (hiddenInput) hiddenInput.value = '';
          previewImg.style.display = 'none';
          if (previewSvg) {
            previewSvg.innerHTML = renderCartoonScene(
              {
                id: 'preview',
                primary_label: primary || subjectDesc,
                secondary_label: secondary,
                detail_hint: '',
                jar_bucket: '',
                pop_distractors: [],
                visual: { mode: 'ai_cartoon', prompt, fallback_emoji_or_badge: '🎨' }
              },
              this.activePack.meta
            );
            previewSvg.style.display = 'block';
          }
          this.showToast('AI tạm giới hạn — tự động chuyển sang cảnh SVG 2D chuẩn!');
        };
        previewImg.src = url;
      }
      if (previewSlot) previewSlot.style.display = 'block';
      if (reloadBtn) reloadBtn.style.display = 'inline-flex';
      soundEngine.playPop();
      this.showToast('Đang sinh ảnh Cartoon 2D...');
    };
    this.root.querySelector('#btn-gen-vocab-art')?.addEventListener('click', triggerVocabArtGen);
    this.root.querySelector('#btn-reload-vocab-art')?.addEventListener('click', triggerVocabArtGen);

    // Per-card Inline 3-Way Visual Controls (Tự sinh / Tự tìm / Tự thêm)
    const runSingleCardAutoGen = (item: LessonItem, customScenePrompt?: string) => {
      const prompt = customScenePrompt
        ? buildUnifiedCartoonPrompt(item.primary_label, item.secondary_label, customScenePrompt, this.activePack.meta.subject)
        : buildUnifiedCartoonPrompt(item.primary_label, item.secondary_label, '', this.activePack.meta.subject);
      item.visual.prompt = prompt;
      this.cardGeneratingIds.add(item.id);
      this.cardPopoverTab[item.id] = 'none';
      this.cardStatusNote[item.id] = '⏳ Đang vẽ ảnh Cartoon 2D...';
      soundEngine.playPop();
      this.render();

      const candidateUrl = generateSeededCartoonUrl(prompt);
      const probe = new Image();
      const timeout = window.setTimeout(() => {
        probe.onerror?.(new Event('timeout'));
      }, 9000);

      probe.onload = () => {
        window.clearTimeout(timeout);
        this.cardGeneratingIds.delete(item.id);
        item.visual.source_type = 'generated';
        item.visual.image_url = candidateUrl;
        item.visual.kid_safe_verified = true;
        item.visual.audit_flagged = false;
        delete item.visual.svg_scene_id;
        setCachedCartoonImage(item.primary_label, candidateUrl, this.activePack.meta.subject);
        this.savedPacks = upsertLessonPack(this.activePack);
        this.cardStatusNote[item.id] = '✨ Đã vẽ xong ảnh Cartoon 2D mới!';
        soundEngine.playBubbleChime();
        this.render();
      };

      probe.onerror = () => {
        window.clearTimeout(timeout);
        this.cardGeneratingIds.delete(item.id);
        item.visual.source_type = 'svg_fallback';
        item.visual.kid_safe_verified = true;
        item.visual.audit_flagged = false;
        delete item.visual.image_url;
        delete item.visual.svg_scene_id;
        this.savedPacks = upsertLessonPack(this.activePack);
        this.cardStatusNote[item.id] = '🎨 AI tạm bận — đã dùng cảnh SVG 2D chuẩn tức thì!';
        soundEngine.playBubbleChime();
        this.render();
      };

      probe.src = candidateUrl;
    };

    this.root.querySelectorAll<HTMLButtonElement>('[data-toggle-card-controls]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const itemId = btn.dataset.toggleCardControls || '';
        this.expandedCardControlId = this.expandedCardControlId === itemId ? null : itemId;
        soundEngine.playPop();
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-autogen]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = this.activePack.items.find((x) => x.id === btn.dataset.cardAutogen);
        if (item) runSingleCardAutoGen(item);
      });
    });

    const runCardInternetSearch = async (id: string, customQuery?: string) => {
      const item = this.activePack.items.find((x) => x.id === id);
      if (!item) return;
      const q = (customQuery ?? this.cardFindQuery[id] ?? item.primary_label).trim();
      if (!q) return;
      this.cardFindQuery[id] = q;
      this.cardInternetLoading.add(id);
      this.render();
      const filterRaw = this.cardInternetFilter[id] ?? 'all';
      const filter: InternetSearchFilter =
        filterRaw === 'svg' ? 'all' : filterRaw === 'illustration' ? 'cartoon' : filterRaw;
      const results = await searchInternetImages(q, filter);
      this.cardInternetResults[id] = results;
      this.cardInternetLoading.delete(id);
      this.render();
    };

    const runPopupSearch = async (append = false) => {
      const q = this.internetPopupQuery.trim();
      if (!q || this.internetPopupFilter === 'svg') {
        this.render();
        return;
      }
      this.internetPopupLoading = true;
      if (!append) {
        this.internetPopupOffset = 0;
        this.internetPopupResults = [];
      }
      this.render();
      const batch = await searchInternetImages(
        q,
        this.internetPopupFilter,
        this.internetPopupOffset
      );
      if (append) {
        const seen = new Set(this.internetPopupResults.map((x) => x.url));
        this.internetPopupResults = [
          ...this.internetPopupResults,
          ...batch.filter((x) => !seen.has(x.url))
        ];
      } else {
        this.internetPopupResults = batch;
      }
      this.internetPopupOffset += batch.length;
      this.internetPopupLoading = false;
      this.render();
    };

    const openInternetPopup = (
      target: { kind: 'card'; itemId: string } | { kind: 'new_item' } | { kind: 'audit_fix' },
      initialQuery: string
    ) => {
      this.internetPopupTarget = target;
      this.internetPopupBaseWord = initialQuery.trim();
      this.internetPopupQuery = initialQuery.trim();
      this.internetPopupFilter = 'all';
      this.internetPopupPasteUrl = '';
      this.internetPopupResults = [];
      this.internetPopupOffset = 0;
      soundEngine.playPop();
      if (this.internetPopupQuery) {
        void runPopupSearch(false);
      } else {
        this.render();
      }
    };

    const applyPopupVisualSelection = (opts: {
      imageUrl?: string;
      svgId?: string;
      sourceLabel?: string;
      attributionText?: string;
    }) => {
      const target = this.internetPopupTarget;
      if (!target) return;

      if (target.kind === 'card') {
        const item = this.activePack.items.find((x) => x.id === target.itemId);
        if (item) {
          item.visual.kid_safe_verified = true;
          item.visual.audit_flagged = false;
          if (opts.svgId) {
            item.visual.source_type = 'searched';
            item.visual.svg_scene_id = opts.svgId;
            delete item.visual.image_url;
            delete item.visual.source_label;
            delete item.visual.attribution_text;
          } else if (opts.imageUrl) {
            item.visual.source_type = 'searched_external';
            item.visual.image_url = opts.imageUrl;
            item.visual.source_label = opts.sourceLabel || 'Third-Party';
            item.visual.attribution_text = opts.attributionText || '';
            delete item.visual.svg_scene_id;
            setCachedCartoonImage(item.primary_label, opts.imageUrl, this.activePack.meta.subject);
          }
          this.savedPacks = upsertLessonPack(this.activePack);
          this.cardPopoverTab[item.id] = 'none';
          this.cardStatusNote[item.id] = `🔍 Đã chọn ảnh từ ${opts.sourceLabel || 'nguồn ngoài'}!`;
          this.showToast(`Đã cập nhật ảnh cho "${item.primary_label}"!`);
        }
      } else if (target.kind === 'new_item') {
        if (opts.svgId) {
          this.newItemSvgSceneId = opts.svgId;
          this.newItemInternetUrl = '';
        } else if (opts.imageUrl) {
          this.newItemInternetUrl = opts.imageUrl;
          this.newItemSvgSceneId = '';
        }
        this.showToast('Đã chọn ảnh cho từ mới!');
      } else if (target.kind === 'audit_fix') {
        if (opts.svgId) {
          this.auditFixSvgId = opts.svgId;
          this.auditFixImageUrl = '';
        } else if (opts.imageUrl) {
          this.auditFixImageUrl = opts.imageUrl;
          this.auditFixSvgId = '';
        }
        this.showToast('Đã chọn ảnh từ nguồn ngoài!');
      }

      this.internetPopupTarget = null;
      soundEngine.playBubbleChime();
      this.render();
    };

    this.root.querySelector('#btn-close-internet-popup')?.addEventListener('click', () => {
      this.internetPopupTarget = null;
      this.render();
    });

    this.root.querySelector<HTMLInputElement>('#input-popup-web-search')?.addEventListener('input', (e) => {
      this.internetPopupQuery = (e.currentTarget as HTMLInputElement).value;
      if (this.internetPopupFilter === 'svg') {
        this.render();
        const inp = this.root.querySelector<HTMLInputElement>('#input-popup-web-search');
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      }
    });

    this.root.querySelector<HTMLInputElement>('#input-popup-web-search')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        void runPopupSearch(false);
      }
    });

    this.root.querySelector('#btn-popup-web-search')?.addEventListener('click', () => {
      void runPopupSearch(false);
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-popup-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = (btn.dataset.popupFilter || 'cartoon') as 'cartoon' | 'all' | 'photo' | 'svg';
        this.internetPopupFilter = val;
        soundEngine.playPop();
        if (val === 'svg') {
          this.render();
        } else {
          void runPopupSearch(false);
        }
      });
    });

    this.root.querySelector('#btn-popup-load-more')?.addEventListener('click', () => {
      void runPopupSearch(true);
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-popup-query-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chipQuery = btn.dataset.popupQueryChip || '';
        if (!chipQuery) return;
        this.internetPopupQuery = chipQuery;
        if (this.internetPopupFilter === 'svg') {
          this.internetPopupFilter = 'cartoon';
        }
        soundEngine.playPop();
        void runPopupSearch(false);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-popup-pick-img]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const imageUrl = btn.dataset.popupPickImg || '';
        const sourceLabel = btn.dataset.sourceLabel || 'Third-Party';
        const attributionText = btn.dataset.attribution || '';
        if (imageUrl) applyPopupVisualSelection({ imageUrl, sourceLabel, attributionText });
      });
    });

    this.root.querySelector('#btn-popup-switch-autogen')?.addEventListener('click', () => {
      const target = this.internetPopupTarget;
      this.internetPopupTarget = null;
      if (target?.kind === 'card') {
        const item = this.activePack.items.find((x) => x.id === target.itemId);
        if (item) runSingleCardAutoGen(item);
      } else if (target?.kind === 'new_item') {
        this.newItemVisualMode = 'auto_gen';
        this.render();
      } else if (target?.kind === 'audit_fix') {
        this.auditFixMode = 'auto_gen';
        this.render();
      }
    });

    this.root.querySelector('#btn-popup-switch-upload')?.addEventListener('click', () => {
      const target = this.internetPopupTarget;
      this.internetPopupTarget = null;
      if (target?.kind === 'card') {
        this.expandedCardControlId = target.itemId;
        this.cardPopoverTab[target.itemId] = 'upload';
        this.cardUploadTab[target.itemId] = 'prompt_url';
        this.render();
      } else if (target?.kind === 'new_item') {
        this.newItemVisualMode = 'user_upload';
        this.render();
      } else if (target?.kind === 'audit_fix') {
        this.auditFixMode = 'user_upload';
        this.render();
      }
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-popup-pick-svg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const svgId = btn.dataset.popupPickSvg || '';
        if (svgId) applyPopupVisualSelection({ svgId });
      });
    });

    this.root.querySelector<HTMLInputElement>('#input-popup-paste-url')?.addEventListener('input', (e) => {
      this.internetPopupPasteUrl = (e.currentTarget as HTMLInputElement).value.trim();
    });

    this.root.querySelector('#btn-popup-apply-paste')?.addEventListener('click', () => {
      const url =
        this.root.querySelector<HTMLInputElement>('#input-popup-paste-url')?.value.trim() ||
        this.internetPopupPasteUrl;
      if (!url) {
        this.showToast('Hãy dán link ảnh trước!');
        return;
      }
      applyPopupVisualSelection({ imageUrl: url });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-open-find]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.cardOpenFind || '';
        const item = this.activePack.items.find((x) => x.id === id);
        if (!item) return;
        openInternetPopup({ kind: 'card', itemId: id }, item.primary_label);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-open-upload]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.cardOpenUpload || '';
        this.cardPopoverTab[id] = this.cardPopoverTab[id] === 'upload' ? 'none' : 'upload';
        soundEngine.playPop();
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLInputElement>('[data-card-find-input]').forEach((input) => {
      input.addEventListener('input', () => {
        const id = input.dataset.cardFindInput || '';
        this.cardFindQuery[id] = input.value;
        if (this.cardInternetFilter[id] === 'svg') {
          this.render();
          const reFocus = this.root.querySelector<HTMLInputElement>(`[data-card-find-input="${id}"]`);
          if (reFocus) {
            reFocus.focus();
            reFocus.setSelectionRange(reFocus.value.length, reFocus.value.length);
          }
        }
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const id = input.dataset.cardFindInput || '';
          void runCardInternetSearch(id, input.value);
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-run-websearch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cardRunWebsearch || '';
        const inputVal = this.root.querySelector<HTMLInputElement>(`[data-card-find-input="${id}"]`)?.value;
        void runCardInternetSearch(id, inputVal);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-net-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cardNetFilter || '';
        const val = (btn.dataset.netVal || 'all') as 'all' | 'illustration' | 'photo' | 'svg';
        this.cardInternetFilter[id] = val;
        soundEngine.playPop();
        if (val !== 'svg') {
          const inputVal = this.root.querySelector<HTMLInputElement>(`[data-card-find-input="${id}"]`)?.value;
          void runCardInternetSearch(id, inputVal);
        } else {
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-apply-webimg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cardApplyWebimg || '';
        const imgUrl = btn.dataset.imgUrl || '';
        const item = this.activePack.items.find((x) => x.id === id);
        if (!item || !imgUrl) return;
        item.visual.source_type = 'searched';
        item.visual.image_url = imgUrl;
        item.visual.kid_safe_verified = true;
        item.visual.audit_flagged = false;
        delete item.visual.svg_scene_id;
        setCachedCartoonImage(item.primary_label, imgUrl, this.activePack.meta.subject);
        this.savedPacks = upsertLessonPack(this.activePack);
        this.cardPopoverTab[id] = 'none';
        this.cardStatusNote[id] = '🌐 Đã import ảnh từ Internet!';
        soundEngine.playBubbleChime();
        this.showToast(`Đã import ảnh từ Internet cho "${item.primary_label}"!`);
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cardFilter || '';
        const val = (btn.dataset.filterVal || 'all') as CuratedSceneFilter;
        this.cardFindFilter[id] = val;
        soundEngine.playPop();
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-apply-svg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cardApplySvg || '';
        const svgId = btn.dataset.svgId || '';
        const item = this.activePack.items.find((x) => x.id === id);
        if (!item || !svgId) return;
        item.visual.source_type = 'searched';
        item.visual.svg_scene_id = svgId;
        item.visual.kid_safe_verified = true;
        item.visual.audit_flagged = false;
        delete item.visual.image_url;
        this.cardPopoverTab[id] = 'none';
        this.cardStatusNote[id] = '🔍 Đã áp dụng cảnh 2D chuẩn!';
        this.savedPacks = upsertLessonPack(this.activePack);
        soundEngine.playBubbleChime();
        this.showToast(`Đã cập nhật ảnh 2D cho "${item.primary_label}"!`);
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-upload-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cardUploadTab || '';
        const tab = (btn.dataset.tabVal || 'file') as 'file' | 'prompt_url';
        this.cardUploadTab[id] = tab;
        soundEngine.playPop();
        this.render();
      });
    });

    const handleCardFileSelect = async (id: string, file: File) => {
      if (!file.type.startsWith('image/')) {
        this.showToast('Vui lòng chọn file PNG, JPG hoặc WEBP!');
        return;
      }
      try {
        const dataUrl = await readImageFileAsDataUrl(file);
        this.cardUploadPreviewUrl[id] = dataUrl;
        soundEngine.playBubbleChime();
        this.render();
      } catch {
        this.showToast('Không thể đọc file ảnh này.');
      }
    };

    this.root.querySelectorAll<HTMLInputElement>('[data-card-file-input]').forEach((input) => {
      input.addEventListener('change', () => {
        const id = input.dataset.cardFileInput || '';
        const file = input.files?.[0];
        if (file) void handleCardFileSelect(id, file);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-card-dropzone]').forEach((zone) => {
      const id = zone.dataset.cardDropzone || '';
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-dragover');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-dragover'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-dragover');
        const file = e.dataTransfer?.files?.[0];
        if (file) void handleCardFileSelect(id, file);
      });
    });

    this.root.querySelectorAll<HTMLInputElement>('[data-card-custom-url]').forEach((input) => {
      input.addEventListener('input', () => {
        const id = input.dataset.cardCustomUrl || '';
        this.cardUploadPreviewUrl[id] = input.value.trim();
        this.render();
        const reFocus = this.root.querySelector<HTMLInputElement>(`[data-card-custom-url="${id}"]`);
        if (reFocus) {
          reFocus.focus();
          reFocus.setSelectionRange(reFocus.value.length, reFocus.value.length);
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-gen-custom-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cardGenCustomPrompt || '';
        const item = this.activePack.items.find((x) => x.id === id);
        const promptInput = this.root.querySelector<HTMLInputElement>(`[data-card-custom-prompt="${id}"]`);
        const customPrompt = promptInput?.value.trim() || '';
        if (item) runSingleCardAutoGen(item, customPrompt);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-card-save-upload]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cardSaveUpload || '';
        const item = this.activePack.items.find((x) => x.id === id);
        const url = this.cardUploadPreviewUrl[id];
        if (!item || !url) return;
        item.visual.source_type = 'uploaded';
        item.visual.image_url = url;
        item.visual.kid_safe_verified = true;
        item.visual.audit_flagged = false;
        delete item.visual.svg_scene_id;
        setCachedCartoonImage(item.primary_label, url, this.activePack.meta.subject);
        this.savedPacks = upsertLessonPack(this.activePack);
        this.cardPopoverTab[id] = 'none';
        this.cardStatusNote[id] = '📎 Đã lưu ảnh tùy chỉnh vào thẻ!';
        soundEngine.playBubbleChime();
        this.showToast(`Đã lưu ảnh mới cho "${item.primary_label}"!`);
        this.render();
      });
    });

    // Visual Audit & Fix Modal Handlers
    this.root.querySelector('#btn-open-visual-audit')?.addEventListener('click', () => {
      soundEngine.playPop();
      this.showAuditModal = true;
      this.render();
    });
    this.root.querySelector('#btn-close-audit-modal')?.addEventListener('click', () => {
      this.showAuditModal = false;
      this.render();
    });
    this.root.querySelector('#btn-normalize-all-visuals')?.addEventListener('click', () => {
      let cleaned = 0;
      this.activePack.items.forEach((item) => {
        const audit = auditItemVisual(item, this.activePack.meta.subject);
        if (!audit.ok || (item.visual.image_url && item.visual.image_url.includes('wikipedia'))) {
          delete item.visual.image_url;
          item.visual.source_type = 'svg_fallback';
          item.visual.kid_safe_verified = true;
          item.visual.audit_flagged = false;
          item.visual.audit_note = '';
          cleaned++;
        } else {
          item.visual.kid_safe_verified = true;
        }
      });
      this.savedPacks = upsertLessonPack(this.activePack);
      soundEngine.playBubbleChime();
      this.showToast(
        cleaned > 0
          ? `Đã chuẩn hóa ${cleaned} thẻ sang đồ họa 2D an toàn cho trẻ em!`
          : 'Tất cả thẻ đã ở trạng thái 2D chuẩn!'
      );
      this.render();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-toggle-flag-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = this.activePack.items.find((x) => x.id === btn.dataset.toggleFlagItem);
        if (!item) return;
        item.visual.audit_flagged = !item.visual.audit_flagged;
        item.visual.kid_safe_verified = !item.visual.audit_flagged;
        this.savedPacks = upsertLessonPack(this.activePack);
        soundEngine.playPop();
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-audit-fix-item]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = this.activePack.items.find((x) => x.id === btn.dataset.auditFixItem);
        if (!item) return;
        this.auditFixItemId = item.id;
        this.auditFixMode =
          item.visual.source_type === 'uploaded'
            ? 'user_upload'
            : item.visual.source_type === 'searched' || item.visual.svg_scene_id
            ? 'auto_find'
            : 'auto_gen';
        this.auditFixQuery = item.primary_label;
        this.auditFixImageUrl = item.visual.image_url || '';
        this.auditFixSvgId = item.visual.svg_scene_id || '';
        this.auditFixPrompt =
          item.visual.prompt ||
          buildUnifiedCartoonPrompt(item.primary_label, item.secondary_label, '', this.activePack.meta.subject);
        soundEngine.playPop();
        this.render();
      });
    });

    this.root.querySelector('#btn-close-audit-fix-modal')?.addEventListener('click', () => {
      this.auditFixItemId = null;
      this.render();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-audit-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.auditMode as 'auto_gen' | 'auto_find' | 'user_upload';
        if (mode) {
          this.auditFixMode = mode;
          soundEngine.playPop();
          this.render();
        }
      });
    });

    this.root.querySelector<HTMLTextAreaElement>('#audit-fix-prompt-input')?.addEventListener('input', (e) => {
      this.auditFixPrompt = (e.currentTarget as HTMLTextAreaElement).value;
    });

    this.root.querySelector('#btn-audit-gen-ai')?.addEventListener('click', () => {
      const prompt = this.auditFixPrompt.trim();
      if (!prompt) return;
      this.auditFixImageUrl = generateSeededCartoonUrl(prompt);
      soundEngine.playPop();
      this.render();
    });

    this.root.querySelector('#btn-audit-use-svg')?.addEventListener('click', () => {
      this.auditFixImageUrl = '';
      this.auditFixSvgId = '';
      soundEngine.playBubbleChime();
      this.render();
    });

    const runAuditWebSearch = async () => {
      const q =
        this.root.querySelector<HTMLInputElement>('#input-audit-svg-search')?.value.trim() ||
        this.auditFixQuery.trim();
      if (!q) return;
      this.auditFixQuery = q;
      this.auditFixInternetLoading = true;
      this.render();
      const filter: InternetSearchFilter =
        this.auditFixInternetFilter === 'svg'
          ? 'all'
          : this.auditFixInternetFilter === 'illustration'
          ? 'cartoon'
          : this.auditFixInternetFilter;
      this.auditFixInternetResults = await searchInternetImages(q, filter);
      this.auditFixInternetLoading = false;
      this.render();
    };

    this.root.querySelector('#btn-audit-websearch')?.addEventListener('click', () => {
      void runAuditWebSearch();
    });

    this.root.querySelector<HTMLInputElement>('#input-audit-svg-search')?.addEventListener('input', (e) => {
      this.auditFixQuery = (e.currentTarget as HTMLInputElement).value;
      if (this.auditFixInternetFilter === 'svg') {
        this.render();
        const input = this.root.querySelector<HTMLInputElement>('#input-audit-svg-search');
        if (input) {
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        }
      }
    });

    this.root.querySelector<HTMLInputElement>('#input-audit-svg-search')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        void runAuditWebSearch();
      }
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-audit-net-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = (btn.dataset.auditNetFilter || 'all') as 'all' | 'illustration' | 'photo' | 'svg';
        this.auditFixInternetFilter = val;
        soundEngine.playPop();
        if (val !== 'svg' && this.auditFixQuery.trim()) {
          void runAuditWebSearch();
        } else {
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-pick-audit-webimg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.auditFixImageUrl = btn.dataset.pickAuditWebimg || '';
        this.auditFixSvgId = '';
        soundEngine.playBubbleChime();
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-pick-audit-svg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.auditFixSvgId = btn.dataset.pickAuditSvg || '';
        this.auditFixImageUrl = '';
        soundEngine.playBubbleChime();
        this.render();
      });
    });

    const handleAuditUploadFile = async (file: File) => {
      if (!file.type.startsWith('image/')) {
        this.showToast('Vui lòng chọn file ảnh PNG, JPG hoặc WEBP!');
        return;
      }
      try {
        this.auditFixImageUrl = await readImageFileAsDataUrl(file);
        soundEngine.playBubbleChime();
        this.render();
      } catch {
        this.showToast('Không thể đọc file ảnh này.');
      }
    };

    this.root.querySelector<HTMLInputElement>('#input-audit-file-upload')?.addEventListener('change', (e) => {
      const file = (e.currentTarget as HTMLInputElement).files?.[0];
      if (file) void handleAuditUploadFile(file);
    });

    const dropzoneAudit = this.root.querySelector<HTMLElement>('#dropzone-audit-upload');
    if (dropzoneAudit) {
      dropzoneAudit.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzoneAudit.classList.add('is-dragover');
      });
      dropzoneAudit.addEventListener('dragleave', () => dropzoneAudit.classList.remove('is-dragover'));
      dropzoneAudit.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzoneAudit.classList.remove('is-dragover');
        const file = e.dataTransfer?.files?.[0];
        if (file) void handleAuditUploadFile(file);
      });
    }

    this.root.querySelector<HTMLInputElement>('#input-audit-custom-url')?.addEventListener('input', (e) => {
      this.auditFixImageUrl = (e.currentTarget as HTMLInputElement).value.trim();
    });

    this.root.querySelector('#btn-save-audit-fix')?.addEventListener('click', () => {
      const item = this.activePack.items.find((x) => x.id === this.auditFixItemId);
      if (!item) return;
      item.visual.prompt = this.auditFixPrompt.trim() || item.visual.prompt;
      item.visual.audit_flagged = false;
      item.visual.audit_note = '';
      item.visual.kid_safe_verified = true;

      if (this.auditFixMode === 'auto_find' && this.auditFixSvgId) {
        item.visual.source_type = 'searched';
        item.visual.svg_scene_id = this.auditFixSvgId;
        delete item.visual.image_url;
      } else if (this.auditFixMode === 'auto_find' && this.auditFixImageUrl) {
        item.visual.source_type = 'searched';
        item.visual.image_url = this.auditFixImageUrl;
        delete item.visual.svg_scene_id;
        setCachedCartoonImage(item.primary_label, this.auditFixImageUrl, this.activePack.meta.subject);
      } else if (this.auditFixMode === 'user_upload' && this.auditFixImageUrl) {
        item.visual.source_type = 'uploaded';
        item.visual.image_url = this.auditFixImageUrl;
        delete item.visual.svg_scene_id;
        setCachedCartoonImage(item.primary_label, this.auditFixImageUrl, this.activePack.meta.subject);
      } else if (this.auditFixImageUrl) {
        item.visual.source_type = 'generated';
        item.visual.image_url = this.auditFixImageUrl;
        delete item.visual.svg_scene_id;
        setCachedCartoonImage(item.primary_label, this.auditFixImageUrl, this.activePack.meta.subject);
      } else {
        item.visual.source_type = 'svg_fallback';
        delete item.visual.image_url;
        delete item.visual.svg_scene_id;
      }

      this.savedPacks = upsertLessonPack(this.activePack);
      this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
      this.auditFixItemId = null;
      soundEngine.playBubbleChime();
      this.showToast(`Đã cập nhật & xác nhận hình ảnh cho "${item.primary_label}"!`);
      this.render();
    });

    this.root.querySelector('#btn-batch-gen-art')?.addEventListener('click', async () => {
      const items = this.activePack.items;
      const progressEl = this.root.querySelector<HTMLElement>('#batch-art-progress');
      if (progressEl) progressEl.style.display = 'block';
      let updated = 0;
      let consecutiveFailures = 0;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (progressEl) {
          progressEl.textContent = `🌐 Đang tải ảnh ${i + 1}/${items.length}: ${item.primary_label}...`;
        }
        try {
          const url = await resolveOnlineImageForItem(item, false);
          if (url) {
            item.visual.image_url = url;
            item.visual.source_type = 'searched_external';
            item.visual.kid_safe_verified = true;
            updated++;
            consecutiveFailures = 0;
          } else {
            consecutiveFailures++;
          }
        } catch {
          consecutiveFailures++;
        }
        if (consecutiveFailures >= 3) {
          this.showToast('Nguồn ảnh tạm giới hạn — tự động dùng đồ họa SVG cục bộ cho các thẻ còn lại!');
          break;
        }
      }
      this.savedPacks = upsertLessonPack(this.activePack);
      soundEngine.playBubbleChime();
      this.showToast(`Đã cập nhật ảnh online cho ${updated}/${items.length} từ vựng!`);
      this.render();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-reload-item-img]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const itemId = btn.dataset.reloadItemImg;
        const item = this.activePack.items.find((x) => x.id === itemId);
        if (!item) return;
        soundEngine.playPop();
        this.showToast(`Đang tìm ảnh online khác cho "${item.primary_label}"...`);
        const url = await resolveOnlineImageForItem(item, true);
        if (url) {
          item.visual.image_url = url;
          item.visual.source_type = 'searched_external';
          item.visual.kid_safe_verified = true;
          delete item.visual.svg_scene_id;
          this.savedPacks = upsertLessonPack(this.activePack);
          this.render();
        } else {
          this.showToast(`Không tìm thấy ảnh khác cho "${item.primary_label}".`);
        }
      });
    });

    this.root.querySelector<HTMLFormElement>('#form-add-custom-grammar')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleCreateCustomGrammar(e.currentTarget as HTMLFormElement);
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-learning-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playPop();
        this.learningMode = btn.dataset.learningMode as LearningMode;
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-unit-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playCardFlip();
        this.unitDetailTab = btn.dataset.unitTab as 'vocab' | 'grammar';
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-speak-text]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const text = btn.dataset.speakText || '';
        if (text) {
          soundEngine.speak(
            text,
            this.activePack.meta.subject === 'english' ? 'en-US' : 'vi-VN'
          );
        }
      });
    });

    this.root.querySelector('#btn-save-unit-meta')?.addEventListener('click', () => {
      const unitTitle = this.root.querySelector<HTMLInputElement>('#meta-unit-input')?.value.trim();
      if (unitTitle) {
        this.activePack.meta.unit_or_topic = unitTitle;
        this.savedPacks = upsertLessonPack(this.activePack);
        soundEngine.playBubbleChime();
        this.showToast(`Đã lưu tên bài học: ${unitTitle}`);
        this.render();
      }
    });

    this.root.querySelector('#btn-clone-as-new-unit')?.addEventListener('click', () => {
      const unitTitle =
        this.root.querySelector<HTMLInputElement>('#meta-unit-input')?.value.trim() ||
        `${this.activePack.meta.unit_or_topic} (Bản sao)`;
      this.activePack.lesson_id = `${this.currentSubjectId}_${Date.now()}`;
      this.activePack.meta.unit_or_topic = unitTitle;
      this.savedPacks = upsertLessonPack(this.activePack);
      soundEngine.playBubbleChime();
      this.showToast(`Đã nhân bản thành Unit mới: ${unitTitle}`);
      this.render();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-launch-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.launchGame as MinigameId;
        if (gid) this.handleLaunchMinigame(gid);
      });
    });

    this.root.querySelector('#btn-edit-from-step3')?.addEventListener('click', () => {
      soundEngine.playCardFlip();
      this.currentStep = 'step_unit_editor';
      this.showLessonEditorPanel = true;
      this.render();
    });

    this.root.querySelector('#btn-edit-lesson-from-game')?.addEventListener('click', () => {
      soundEngine.playCardFlip();
      this.currentStep = 'step_unit_editor';
      this.showLessonEditorPanel = true;
      this.render();
    });

    // Noodles Interactive Codebase Map Modal
    this.root.querySelector('#btn-open-noodles-map')?.addEventListener('click', () => {
      soundEngine.playPop();
      this.showNoodlesModal = true;
      this.render();
    });
    this.root.querySelector('#btn-close-noodles-modal')?.addEventListener('click', () => {
      this.showNoodlesModal = false;
      this.render();
    });

    // Global Utilities
    this.root.querySelector('#btn-toggle-mute')?.addEventListener('click', () => {
      soundEngine.toggleMute();
      this.render();
    });

    this.root.querySelector('#btn-open-json-modal')?.addEventListener('click', () => {
      soundEngine.playPop();
      this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
      this.showJsonAiModal = true;
      this.render();
    });
    this.root.querySelector('#btn-open-json-modal-2')?.addEventListener('click', () => {
      soundEngine.playPop();
      this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
      this.showJsonAiModal = true;
      this.render();
    });
    this.root.querySelector('#btn-close-json-modal')?.addEventListener('click', () => {
      this.showJsonAiModal = false;
      this.render();
    });

    this.root.querySelector('#btn-open-add-subject')?.addEventListener('click', () => {
      soundEngine.playPop();
      this.showAddSubjectModal = true;
      this.render();
    });
    this.root.querySelector('#btn-close-subject-modal')?.addEventListener('click', () => {
      this.showAddSubjectModal = false;
      this.render();
    });
    this.root.querySelector<HTMLFormElement>('#form-create-subject')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget as HTMLFormElement);
      const id = String(fd.get('id') || '')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, '');
      const shortLabel = String(fd.get('shortLabel') || '').trim();
      const emoji = String(fd.get('emoji') || '📘').trim();
      const visualMode = (fd.get('visualMode') as VisualMode) || 'ai_cartoon';
      const buckets = String(fd.get('buckets') || 'Nhóm 1, Nhóm 2')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      if (!id || !shortLabel) return;
      this.subjects = addCustomSubject({
        id,
        label: `${shortLabel} (Kết nối tri thức 1–9)`,
        shortLabel,
        emoji,
        accentBg: '#FFCFD2',
        accentBorder: '#3B281E',
        badgeText: 'KẾT NỐI TRI THỨC',
        defaultVisualMode: visualMode,
        sampleTextbooks: [`${shortLabel} - Kết nối tri thức với cuộc sống`],
        sampleBuckets: buckets.length > 0 ? buckets : ['Nhóm A', 'Nhóm B'],
        isCustom: true
      });
      this.showAddSubjectModal = false;
      this.handleSelectSubject(id);
      this.showToast(`Đã thêm môn học mới: ${emoji} ${shortLabel}!`);
    });

    this.root.querySelector('#btn-open-ai-img-config')?.addEventListener('click', () => {
      soundEngine.playPop();
      this.showAiImageModal = true;
      this.render();
    });
    this.root.querySelector('#btn-close-ai-modal')?.addEventListener('click', () => {
      this.showAiImageModal = false;
      this.render();
    });
    this.root.querySelector<HTMLFormElement>('#form-ai-img-config')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget as HTMLFormElement);
      const provider = (fd.get('provider') as 'offline_svg' | 'pollinations' | 'custom_endpoint') || 'offline_svg';
      const endpointUrl = String(fd.get('endpointUrl') || '').trim();
      const apiKey = String(fd.get('apiKey') || '').trim();

      saveImageGenConfig({
        provider,
        enabled: provider !== 'offline_svg',
        endpointUrl,
        apiKey
      });
      this.showAiImageModal = false;
      soundEngine.playBubbleChime();
      this.showToast(
        provider === 'offline_svg'
          ? 'Đã bật chế độ Offline Badge!'
          : 'Đã bật chế độ sinh ảnh AI Cartoon!'
      );
      this.render();
    });

    const rawNotesEl = this.root.querySelector<HTMLTextAreaElement>('#quick-raw-notes');
    rawNotesEl?.addEventListener('input', () => {
      this.rawQuickBuildNotes = rawNotesEl.value;
      const promptArea = this.root.querySelector<HTMLTextAreaElement>('#ai-system-prompt-textarea');
      if (promptArea) {
        promptArea.value = buildAISystemPrompt(
          this.activePack.meta.subject,
          this.activePack.meta.grade_or_age,
          this.activePack.meta.textbook,
          this.activePack.meta.unit_or_topic,
          this.rawQuickBuildNotes
        );
      }
    });

    this.root.querySelector('#btn-copy-ai-prompt')?.addEventListener('click', () => {
      const promptArea = this.root.querySelector<HTMLTextAreaElement>('#ai-system-prompt-textarea');
      if (promptArea) {
        navigator.clipboard?.writeText(promptArea.value);
        soundEngine.playPop();
        this.showToast('Đã sao chép System Prompt!');
      }
    });

    this.root.querySelector('#btn-instant-build-json')?.addEventListener('click', () => {
      this.handleQuickBuildJson();
    });

    const jsonEditorEl = this.root.querySelector<HTMLTextAreaElement>('#json-schema-editor');
    jsonEditorEl?.addEventListener('input', () => {
      this.jsonEditorText = jsonEditorEl.value;
    });

    this.root.querySelector('#btn-validate-and-apply-json')?.addEventListener('click', () => {
      this.handleValidateAndApplyJson();
    });

    this.root.querySelector('#btn-export-active-json')?.addEventListener('click', () => {
      const dataStr = JSON.stringify(this.activePack, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.activePack.lesson_id}.json`;
      a.click();
      URL.revokeObjectURL(url);
      soundEngine.playPop();
      this.showToast('Đã xuất file JSON Giáo Án!');
    });

    const fileInput = this.root.querySelector<HTMLInputElement>('#input-import-json-file');
    fileInput?.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        this.jsonEditorText = String(reader.result || '');
        this.handleValidateAndApplyJson();
      };
      reader.readAsText(file);
    });

    this.root.querySelector('#btn-reset-starter-packs')?.addEventListener('click', () => {
      this.savedPacks = resetStarterPacks();
      this.activePack = JSON.parse(JSON.stringify(this.savedPacks[0]));
      this.currentSubjectId = this.activePack.meta.subject;
      this.currentGrade = this.activePack.meta.grade_or_age;
      this.jsonEditorText = JSON.stringify(this.activePack, null, 2);
      this.showJsonAiModal = false;
      soundEngine.playBubbleChime();
      this.showToast('Đã khôi phục toàn bộ các Unit mẫu Lớp 1–9!');
      this.render();
    });
  }
}

export function bootstrapApp() {
  soundEngine.init();
  const appRoot = document.getElementById('app');
  if (appRoot) {
    new HocGiChoiNayApp(appRoot);
  }
}

window.addEventListener('DOMContentLoaded', bootstrapApp);
