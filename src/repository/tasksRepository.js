import Task from "../model/Task.js";

let tasks = [];
let idCounter = 1;

export const create = (title, description, dueDate) => {
  const task = new Task(idCounter++, title, description, dueDate);
  tasks.push(task);
  return task;
};

export const findAll = () => tasks;

export const findById = (id) => tasks.find((t) => t.id === id);

export const updateStatus = (id, status) => {
  const task = findById(id);
  if (!task) return null;
  task.status = status;
  return task;
};

export const remove = (id) => {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
};

export const getOverdue = () => {
  const now = new Date();
  return tasks.filter(
    (t) => t.dueDate && new Date(t.dueDate) < now && t.status !== "done"
  );
};
