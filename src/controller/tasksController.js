import * as service from "../service/tasksService.js";

export const createTask = (req, res, next) => {
  try {
    const task = service.createTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

export const getTasks = (req, res, next) => {
  try {
    const tasks = service.getTasks(req.query.status);
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

export const updateStatus = (req, res, next) => {
  try {
    const task = service.updateStatus(req.params.id, req.body.status);
    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const deleteTask = (req, res, next) => {
  try {
    service.deleteTask(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const getOverdue = (req, res, next) => {
  try {
    const overdue = service.getOverdue();
    res.json(overdue);
  } catch (err) {
    next(err);
  }
};
