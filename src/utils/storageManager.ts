import { LessonPack, SubjectDefinition } from '../types/schema';
import { DEFAULT_SUBJECTS, INITIAL_SAVED_PACKS } from '../data/starterPacks';
import { validateLessonPack } from './validator';

const STORAGE_KEYS = {
  SAVED_PACKS: 'hgcn_saved_lesson_packs_v6',
  CUSTOM_SUBJECTS: 'hgcn_custom_subjects_v6',
  ACTIVE_PACK: 'hgcn_active_pack_v6'
};

export function loadAllSubjects(): SubjectDefinition[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_SUBJECTS);
    if (raw) {
      const custom: SubjectDefinition[] = JSON.parse(raw);
      if (Array.isArray(custom)) {
        const merged = [...DEFAULT_SUBJECTS];
        custom.forEach((c) => {
          if (c && c.id && !merged.some((m) => m.id === c.id)) {
            merged.push({ ...c, isCustom: true });
          }
        });
        return merged;
      }
    }
  } catch {
    // ignore
  }
  return [...DEFAULT_SUBJECTS];
}

export function addCustomSubject(subject: SubjectDefinition): SubjectDefinition[] {
  const current = loadAllSubjects();
  const existingIdx = current.findIndex((s) => s.id === subject.id);
  if (existingIdx >= 0) {
    current[existingIdx] = { ...subject, isCustom: true };
  } else {
    current.push({ ...subject, isCustom: true });
  }
  const customOnly = current.filter((s) => s.isCustom);
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_SUBJECTS, JSON.stringify(customOnly));
  } catch {
    // ignore
  }
  return current;
}

export function loadSavedLessonPacks(): LessonPack[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_PACKS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const validPacks: LessonPack[] = [];
        parsed.forEach((p) => {
          const res = validateLessonPack(p);
          if (res.valid && res.pack) {
            validPacks.push(res.pack);
          }
        });
        INITIAL_SAVED_PACKS.forEach((starter) => {
          if (!validPacks.some((vp) => vp.lesson_id === starter.lesson_id)) {
            validPacks.push(JSON.parse(JSON.stringify(starter)));
          }
        });
        if (validPacks.length > 0) {
          return validPacks;
        }
      }
    }
  } catch {
    // ignore
  }
  saveAllLessonPacks(INITIAL_SAVED_PACKS);
  return JSON.parse(JSON.stringify(INITIAL_SAVED_PACKS));
}

export function saveAllLessonPacks(packs: LessonPack[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SAVED_PACKS, JSON.stringify(packs));
  } catch {
    // ignore
  }
}

export function upsertLessonPack(pack: LessonPack): LessonPack[] {
  const packs = loadSavedLessonPacks();
  const idx = packs.findIndex((p) => p.lesson_id === pack.lesson_id);
  const copy = JSON.parse(JSON.stringify(pack));
  if (idx >= 0) {
    packs[idx] = copy;
  } else {
    packs.unshift(copy);
  }
  saveAllLessonPacks(packs);
  saveActiveLessonPack(copy);
  return packs;
}

export function deleteLessonPack(lessonId: string): LessonPack[] {
  const packs = loadSavedLessonPacks().filter((p) => p.lesson_id !== lessonId);
  const finalPacks = packs.length > 0 ? packs : JSON.parse(JSON.stringify(INITIAL_SAVED_PACKS));
  saveAllLessonPacks(finalPacks);
  return finalPacks;
}

export function resetStarterPacks(): LessonPack[] {
  const fresh = JSON.parse(JSON.stringify(INITIAL_SAVED_PACKS));
  saveAllLessonPacks(fresh);
  saveActiveLessonPack(fresh[0]);
  return fresh;
}

export function loadActiveLessonPack(): LessonPack {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACTIVE_PACK);
    if (raw) {
      const res = validateLessonPack(raw);
      if (res.valid && res.pack) {
        return res.pack;
      }
    }
  } catch {
    // ignore
  }
  const saved = loadSavedLessonPacks();
  const grade4Default = saved.find((p) => p.lesson_id === 'eng_g4_u1') || saved[0];
  return JSON.parse(JSON.stringify(grade4Default));
}

export function saveActiveLessonPack(pack: LessonPack): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PACK, JSON.stringify(pack));
  } catch {
    // ignore
  }
}
