import type { ContentPack, Screen } from "@/lib/content/schema";

/** One screen flattened into pack-order with its lesson context. */
export interface FlatScreen {
  screen: Screen;
  lessonId: string;
  lessonTitle: string;
  /** 1-based lesson number within the pack. */
  lessonIndex: number;
  /** 1-based position of the screen within its lesson. */
  screenInLesson: number;
  /** Total screens in this screen's lesson. */
  lessonScreenCount: number;
  /** 0-based position across the whole pack. */
  globalIndex: number;
}

/** Flatten a pack into an ordered list of screens with lesson context. */
export function flattenScreens(pack: ContentPack): FlatScreen[] {
  const flat: FlatScreen[] = [];
  let global = 0;
  pack.lessons.forEach((lesson, li) => {
    lesson.screens.forEach((screen, si) => {
      flat.push({
        screen,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        lessonIndex: li + 1,
        screenInLesson: si + 1,
        lessonScreenCount: lesson.screens.length,
        globalIndex: global++,
      });
    });
  });
  return flat;
}

/** All screen ids in a pack. */
export function packScreenIds(pack: ContentPack): string[] {
  return pack.lessons.flatMap((l) => l.screens.map((s) => s.id));
}

/** All screen ids in a given lesson of a pack. */
export function lessonScreenIds(pack: ContentPack, lessonId: string): string[] {
  const lesson = pack.lessons.find((l) => l.id === lessonId);
  return lesson ? lesson.screens.map((s) => s.id) : [];
}

/** Total screen count across a pack. */
export function screenCount(pack: ContentPack): number {
  return pack.lessons.reduce((n, l) => n + l.screens.length, 0);
}

/**
 * The first screen id not yet completed (for "Resume"), or the last screen if
 * everything is done (so a finished pack still opens to a sensible place).
 */
export function firstIncompleteScreenId(
  pack: ContentPack,
  isCompleted: (screenId: string) => boolean,
): string {
  const ids = packScreenIds(pack);
  return ids.find((id) => !isCompleted(id)) ?? ids[ids.length - 1];
}

/** Count of completed screens in a pack, given a completion predicate. */
export function completedCount(
  pack: ContentPack,
  isCompleted: (screenId: string) => boolean,
): number {
  return packScreenIds(pack).filter(isCompleted).length;
}
