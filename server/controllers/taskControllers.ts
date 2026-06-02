import { Request, Response } from "express";
import Task from "../models/taskModel";
import { validateID } from "../utils/validateID";

// Controller to POST a new task
export const createTask = async (req: Request, res: Response) => {
  const { title, description, tag } = req.body;

  if (!title || !description || !tag) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const task = await Task.create(req.body);
  res.status(201).json({ message: "Task created successfully", task });
};

// Controller to GET all tasks
export const getAllTask = async (req: Request, res: Response) => {
  const tasks = await Task.find({});
  res.status(200).json({ message: "All tasks retrieved successfully", tasks });
};

// export { createTask, getAllTask };

// controller to edit an existing task by ID
export const editTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!validateID(id as string)) {
    return res.status(400).json({ message: `Invalid ID:{id}` });
  }
  const task = await Task.findByIdAndUpdate(id, req.body, { new: true });
  if (!task) {
    return res.status(400).json({ message: "Task not found" });
  }
  res.status(200).json({ message: "Task updated successfully", task });
};

// controller to delete an existing task by ID
export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!validateID(id as string)) {
    return res.status(400).json({ message: `Invalid ID:{id}` });
  }
  const task = await Task.findByIdAndDelete(id);
  if (!task) {
    return res.status(400).json({ message: "Task not found" });
  }
  res.status(200).json({ message: "Task updated successfully" });
};

// controller to get each task by ID
export const getTaskById = async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!validateID(id as string)) {
    return res.status(400).json({ message: `Invalid ID:{id}` });
  }
  const task = await Task.findById(id);
  if (!task) {
    return res.status(400).json({ message: "Task not found" });
  }
  res.status(200).json({ message: "Task retrieved successfully", task });
};
