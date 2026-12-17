import { storageGet, storageSet, storageRemove } from './utils.js';

const STORAGE_KEY = 'ai-foundations-progress-v1';
let memoryFallback = { completed: [] };

function read() {
  const stored = storageGet(STORAGE_KEY, null);
  if (stored && Array.isArray(stored.completed)) {
    return { completed: stored.completed.map(Number).filter((id) => Number.isInteger(id) && id >= 1 && id <= 10) };
  }
  return { ...memoryFallback, completed: [...memoryFallback.completed] };
}

function write(progress) {
  memoryFallback = progress;
  storageSet(STORAGE_KEY, { version: 1, completed: [...new Set(progress.completed)].sort((a, b) => a - b) });
}

export function getCompletedLessons() {
  return [...new Set(read().completed)].sort((a, b) => a - b);
}

export function isLessonComplete(id) {
  return getCompletedLessons().includes(Number(id));
}

export function getCompletionCount() {
  return getCompletedLessons().length;
}

export function setLessonComplete(id, completed) {
  const lessonId = Number(id);
  const progress = read();
  const set = new Set(progress.completed);
  if (completed) set.add(lessonId);
  else set.delete(lessonId);
  progress.completed = [...set];
  write(progress);
  return completed;
}

export function toggleLessonComplete(id) {
  return setLessonComplete(id, !isLessonComplete(id));
}

export function resetProgress() {
  memoryFallback = { completed: [] };
  storageRemove(STORAGE_KEY);
}
