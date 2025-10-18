import * as repo from "../repository/tasksRepository.js";

export const createTask = (data) => {
  if (!data.title) throw new Error("El título es obligatorio");
  return repo.create(data.title, data.description, data.dueDate);
};

export const getTasks = (status) => {
  const tasks = repo.findAll();
  if (status) return tasks.filter((t) => t.status === status);
  return tasks;
};

export const updateStatus = (id, status) => {
  const valid = ["pending", "in-progress", "done"];
  if (!valid.includes(status)) throw new Error("Estado inválido");
  const task = repo.updateStatus(Number(id), status);
  if (!task) throw new Error("Tarea no encontrada");
  return task;
};

export const deleteTask = (id) => {
  const ok = repo.remove(Number(id));
  if (!ok) throw new Error("Tarea no encontrada");
};

export const getOverdue = () => repo.getOverdue();
