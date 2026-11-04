export interface CoinData {
  id: string;
  value: 1 | 2;
  student: string;
  task: string;
  date: string;
  lesson?: string;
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
