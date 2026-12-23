// Task list helpers for tasks.html.
export function openCount(tasks) {
  return tasks.filter(task => !task.done).length;
}

export function doneCount(tasks) {
  return tasks.filter(task => task.done).length;
}

export function hasOpen(tasks) {
  return tasks.some(task => !task.done);
}

export function addTask(tasks, title) {
  return [...tasks, { id: tasks.length + 1, title, done: false }];
}
