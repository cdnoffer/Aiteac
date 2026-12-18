import lesson01 from './lesson01.js';
import lesson02 from './lesson02.js';
import lesson03 from './lesson03.js';
import lesson04 from './lesson04.js';
import lesson05 from './lesson05.js';
import lesson06 from './lesson06.js';
import lesson07 from './lesson07.js';
import lesson08 from './lesson08.js';
import lesson09 from './lesson09.js';
import lesson10 from './lesson10.js';

export const LESSONS = [lesson01, lesson02, lesson03, lesson04, lesson05, lesson06, lesson07, lesson08, lesson09, lesson10];

export const CATEGORIES = [
  {
    id: 'history',
    number: '01',
    title: 'History of Artificial Intelligence',
    shortTitle: 'History of AI',
    description:
      'From Turing’s question and the Dartmouth workshop to the AI winters, expert systems, deep learning and the rise of generative AI.',
    lessonIds: [1],
    accent: 'blue',
  },
  {
    id: 'math',
    number: '02',
    title: 'Mathematical Foundations',
    shortTitle: 'Mathematical Foundations',
    description:
      'Functions, lines, vectors, matrices, probability and statistics — the language in which models are written.',
    lessonIds: [2],
    accent: 'purple',
  },
  {
    id: 'ml',
    number: '03',
    title: 'Machine Learning',
    shortTitle: 'Machine Learning',
    description:
      'How a model turns data into predictions, measures its errors and improves step by step through optimisation.',
    lessonIds: [3, 4],
    accent: 'teal',
  },
  {
    id: 'neural',
    number: '04',
    title: 'Neural Networks and Deep Learning',
    shortTitle: 'Neural Networks',
    description:
      'From a single artificial neuron and the perceptron to layered networks trained by backpropagation.',
    lessonIds: [5, 6],
    accent: 'blue',
  },
  {
    id: 'modern',
    number: '05',
    title: 'Modern Artificial Intelligence',
    shortTitle: 'Modern AI',
    description:
      'Reinforcement learning, tokenisation, embeddings, self-attention, Transformers and how large language models are trained.',
    lessonIds: [7, 8],
    accent: 'purple',
  },
  {
    id: 'future',
    number: '06',
    title: 'Limitations and the Future of AI',
    shortTitle: 'Limitations & Future',
    description:
      'Overfitting, bias, hallucination, reliability and the scientific and social questions that shape what comes next.',
    lessonIds: [9, 10],
    accent: 'teal',
  },
];

export const COURSE_STATS = {
  lessons: LESSONS.length,
  minutes: LESSONS.reduce((total, lesson) => total + lesson.duration, 0),
  labs: 6,
  mathTopics: 25,
};

export function getLesson(id) {
  return LESSONS.find((lesson) => lesson.id === Number(id)) || null;
}

export function getCategory(id) {
  return CATEGORIES.find((category) => category.id === id) || null;
}

export function getCategoryForLesson(lesson) {
  return getCategory(lesson.categoryId);
}

export function getLessonsForCategory(category) {
  return category.lessonIds.map(getLesson).filter(Boolean);
}

export function getAdjacentLessons(id) {
  const index = LESSONS.findIndex((lesson) => lesson.id === Number(id));
  return {
    previous: index > 0 ? LESSONS[index - 1] : null,
    next: index >= 0 && index < LESSONS.length - 1 ? LESSONS[index + 1] : null,
  };
}

export function getLessonDemoTitle(lesson) {
  return lesson ? `${String(lesson.id).padStart(2, '0')} · ${lesson.title}` : '';
}
