/**
 * Проверяет, является ли задача просроченной.
 * Просроченной считается только незавершённая задача,
 * у которой указана дата завершения и эта дата меньше текущей.
 */
export function isOverdue(task) {
  // Если даты нет — задача не просрочена
  if (!task.dueDate) {
    return false;
  }

  // Если задача уже выполнена — она не считается просроченной
  if (task.completed) {
    return false;
  }

  // Сравниваем только даты (без времени)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(task.dueDate);
  due.setHours(0, 0, 0, 0);

  return due < today;
}