const today = new Date().toISOString().split('T')[0];

const getRelativeDate = (daysOffset) => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
};

export const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Computer Science',
  'Biology',
  'History',
  'Literature',
  'English',
];

export const INITIAL_TASKS = [
  {
    id: 't-1',
    title: 'Решить задачи по квадратным уравнениям',
    description: 'Выполнить номера 1–18 из учебника алгебры, глава 4.',
    subject: 'Mathematics',
    deadline: today,
    priority: 'high',
    completed: false,
  },
  {
    id: 't-2',
    title: 'Конспект по истории Кыргызстана',
    description: 'Подготовить краткий обзор ключевых событий XIX века.',
    subject: 'History',
    deadline: today,
    priority: 'medium',
    completed: true,
  },
  {
    id: 't-3',
    title: 'Лабораторная работа по биологии: Митоз',
    description: 'Оформить наблюдения под микроскопом и написать выводы.',
    subject: 'Biology',
    deadline: getRelativeDate(1),
    priority: 'high',
    completed: false,
  },
  {
    id: 't-4',
    title: 'Алгоритмы сортировки на JavaScript',
    description: 'Разобрать Bubble Sort и Quick Sort, написать примеры кода.',
    subject: 'Computer Science',
    deadline: getRelativeDate(2),
    priority: 'medium',
    completed: false,
  },
  {
    id: 't-5',
    title: 'Эссе по английскому языку',
    description: 'Написать эссе на 250 слов о влиянии технологий на образование.',
    subject: 'English',
    deadline: getRelativeDate(4),
    priority: 'low',
    completed: false,
  },
];

export const INITIAL_QUIZZES = [
  {
    id: 'q-1',
    title: 'Алгебра: Квадратные уравнения и функции',
    subject: 'Mathematics',
    questions: [
      {
        id: 'q1-1',
        question: 'Чему равен дискриминант уравнения x² - 5x + 6 = 0?',
        options: ['1', '25', '-1', '49'],
        correctIndex: 0,
      },
      {
        id: 'q1-2',
        question: 'Сколько действительных корней имеет уравнение, если D < 0?',
        options: ['Два корня', 'Один корень', 'Ни одного корня', 'Бесконечно много'],
        correctIndex: 2,
      },
      {
        id: 'q1-3',
        question: 'Что является графиком квадратичной функции y = ax² + bx + c?',
        options: ['Прямая', 'Гипербола', 'Парабола', 'Окружность'],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'q-2',
    title: 'Основы информатики и веб-разработки',
    subject: 'Computer Science',
    questions: [
      {
        id: 'q2-1',
        question: 'Какой хук в React используется для управления состоянием компонента?',
        options: ['useEffect', 'useState', 'useRef', 'useMemo'],
        correctIndex: 1,
      },
      {
        id: 'q2-2',
        question: 'Какое хранилище браузера сохраняет данные даже после перезагрузки страницы?',
        options: ['SessionCache', 'LocalStorage', 'TempMemory', 'WindowState'],
        correctIndex: 1,
      },
      {
        id: 'q2-3',
        question: 'Какая временная сложность у бинарного поиска (Binary Search)?',
        options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'q-3',
    title: 'Физика: Законы Ньютона и механика',
    subject: 'Physics',
    questions: [
      {
        id: 'q3-1',
        question: 'В каких единицах СИ измеряется сила?',
        options: ['Джоуль (Дж)', 'Ватт (Вт)', 'Ньютон (Н)', 'Паскаль (Па)'],
        correctIndex: 2,
      },
      {
        id: 'q3-2',
        question: 'Какая формула выражает второй закон Ньютона?',
        options: ['F = m · a', 'E = m · c²', 'p = m · v', 'A = F · s'],
        correctIndex: 0,
      },
    ],
  },
];

export const INITIAL_QUIZ_RESULTS = [
  {
    id: 'res-1',
    quizId: 'q-1',
    quizTitle: 'Алгебра: Квадратные уравнения и функции',
    subject: 'Mathematics',
    score: 3,
    total: 3,
    percentage: 100,
    date: getRelativeDate(-2),
  },
  {
    id: 'res-2',
    quizId: 'q-2',
    quizTitle: 'Основы информатики и веб-разработки',
    subject: 'Computer Science',
    score: 2,
    total: 3,
    percentage: 67,
    date: getRelativeDate(-1),
  },
];

export const WEEKLY_ACTIVITY = [
  { day: 'Пн', completed: 4, focusMins: 75 },
  { day: 'Вт', completed: 5, focusMins: 100 },
  { day: 'Ср', completed: 3, focusMins: 50 },
  { day: 'Чт', completed: 6, focusMins: 125 },
  { day: 'Пт', completed: 4, focusMins: 75 },
  { day: 'Сб', completed: 2, focusMins: 50 },
  { day: 'Вс', completed: 3, focusMins: 75 },
];
