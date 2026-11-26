export interface CoinData {
  id: string;
  value: 1 | 2;
  student: string;
  task: string;
  date: string;
  lesson?: string;
}

const HOMOGLYPH_MAP: Record<string, string> = {
  a: 'а',
  c: 'с',
  e: 'е',
  i: 'і',
  k: 'к',
  m: 'м',
  o: 'о',
  p: 'р',
  t: 'т',
  x: 'х',
  y: 'у',
  ё: 'е',
};

const TASK_LESSON_PATTERNS = [
  /(?:заняття|занятие|урок|тема|lesson)\s*#?\s*(\d+)/iu,
  /^\s*(\d+)\s*[.\s):-]/u,
];

export function normalizeStudentKey(name: string): string {
  const lowered = (name || '').trim().toLowerCase();
  let mapped = '';
  for (const ch of lowered) {
    mapped += HOMOGLYPH_MAP[ch] ?? ch;
  }
  const cleaned = mapped.replace(/[^\p{L}\p{N}\s]/gu, ' ');
  const tokens = cleaned.split(/\s+/).filter(Boolean).sort();
  return tokens.join(' ');
}

export function extractTaskLessonNum(task: string): number | null {
  const text = (task || '').trim();
  if (!text) return null;
  for (const pat of TASK_LESSON_PATTERNS) {
    const m = text.match(pat);
    if (m) {
      const n = Number(m[1]);
      if (Number.isFinite(n) && n > 0) return n;
    }
  }
  return null;
}

export function isDuplicateCoin(
  a: Pick<CoinData, 'student' | 'task'>,
  b: Pick<CoinData, 'student' | 'task'>
): boolean {
  const keyA = normalizeStudentKey(a.student);
  const keyB = normalizeStudentKey(b.student);
  if (!keyA || keyA !== keyB) return false;

  const taskA = (a.task || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const taskB = (b.task || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (taskA && taskA === taskB) return true;

  const lessonA = extractTaskLessonNum(a.task);
  const lessonB = extractTaskLessonNum(b.task);
  return lessonA !== null && lessonB !== null && lessonA === lessonB;
}

export function deduplicateCoins(coins: CoinData[]): CoinData[] {
  const result: CoinData[] = [];
  for (const coin of coins) {
    if (!coin || typeof coin !== 'object') continue;
    if (result.some((existing) => isDuplicateCoin(existing, coin))) continue;
    result.push(coin);
  }
  return result;
}

export const DEFAULT_COINS: CoinData[] = [
  {
    id: "coin-1",
    value: 2,
    student: "Alex Bunke",
    task: "Заняття 4. Функції, обробка помилок (try-except) з Cursor",
    date: "2026-10-03"
  },
  {
    id: "coin-2",
    value: 2,
    student: "Illia Barinov",
    task: "Заняття 4. Функції, обробка помилок (try-except) з Cursor",
    date: "2026-10-03"
  },
  {
    id: "coin-3",
    value: 1,
    student: "Олександр Білозерцев",
    task: "Заняття 4. Функції, обробка помилок (try-except) з Cursor",
    date: "2026-10-02"
  },
  {
    id: "coin-4",
    value: 1,
    student: "Cережа Nikipelov",
    task: "Заняття 4. Функції, обробка помилок (try-except) з Cursor",
    date: "2026-10-01"
  },
  {
    id: "coin-5",
    value: 2,
    student: "Богдан Мотеко",
    task: "Заняття 4. Функції, обробка помилок (try-except) з Cursor",
    date: "2026-10-08"
  },
  {
    id: "coin-6",
    value: 2,
    student: "Богдан Мотеко",
    task: "Заняття 8. Проєкт «Менеджер задач»: перший робочий код",
    date: "2026-11-04"
  },
  {
    id: "coin-7",
    value: 2,
    student: "Cережа Nikipelov",
    task: "Заняття 7. UML та флоучарти: планування проєкту до написання коду",
    date: "2026-11-01"
  },
  {
    id: "coin-8",
    value: 2,
    student: "Mykhailo Yakutovych",
    task: "Заняття 8. Проєкт «Менеджер задач»: перший робочий код",
    date: "2026-10-31"
  },
  {
    id: "coin-9",
    value: 2,
    student: "Олександр Білозерцев",
    task: "Заняття 8. Проєкт «Менеджер задач»: перший робочий код",
    date: "2026-10-30"
  },
  {
    id: "coin-10",
    value: 2,
    student: "Oleksii",
    task: "Заняття 8. Проєкт «Менеджер задач»: перший робочий код",
    date: "2026-10-30"
  },
  {
    id: "coin-11",
    value: 1,
    student: "Oleksii",
    task: "Заняття 7. UML та флоучарти: планування проєкту до написання коду",
    date: "2026-10-27"
  },
  {
    id: "coin-12",
    value: 2,
    student: "Марія Нальовіна",
    task: "Заняття 8. Проєкт «Менеджер задач»: перший робочий код",
    date: "2026-10-27"
  },
  {
    id: "coin-13",
    value: 2,
    student: "Богдан Мотеко",
    task: "Заняття 6. Obsidian та NotebookLM: власна база знань розробника",
    date: "2026-10-22"
  },
  {
    id: "coin-14",
    value: 2,
    student: "Cережа Nikipelov",
    task: "Заняття 6. Obsidian та NotebookLM: власна база знань розробника",
    date: "2026-10-16"
  }
];
