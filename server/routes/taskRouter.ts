import { Router } from "express";
import {
  createTask,
  deleteTask,
  editTask,
  getAllTask,
  getTaskById,
} from "../controllers/taskControllers";

const router = Router();

router.post("/create", createTask);
router.get("/", getAllTask);
router.get("/each/:id", getTaskById);
router.patch("/edit/:id", editTask);
router.delete("/delete/:id", deleteTask);
export default router;

// these are endpoints used for fetching the data from mongodb, the one in frontend is for url, backend is for the endpoint
