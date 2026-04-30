import express from "express";
import Task from "../models/Task.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, async (req,res)=>{
  const task = await Task.create({...req.body, userId:req.user.id});
  res.json(task);
});

router.get("/", auth, async (req,res)=>{
  const tasks = await Task.find({userId:req.user.id});
  res.json(tasks);
});

export default router;