import express from "express";
import * as tasksController from "./controller/tasksController.js";

const router = express.Router();

router.post("/", tasksController.createTask);
router.get("/", tasksController.getTasks);
router.get("/overdue", tasksController.getOverdue);
router.patch("/:id/status", tasksController.updateStatus);
router.delete("/:id", tasksController.deleteTask);

export default router;
