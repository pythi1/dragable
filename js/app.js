// Entry point
import { saveTasks, loadTasks } from "./storage.js";
import { renderBoard } from "./render.js";
import { enableDragDrop } from "./dragdrop.js";

const taskForm = document.getElementById("taskForm");
const boardEl = document.getElementById("board");

let tasks = loadTasks();
renderBoard(tasks);
enableDragDrop(boardEl);

taskForm.addEventListener("submit", e => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!title || !description) return;

  const newTask = {
    id: Date.now().toString(),
    title,
    description,
    status: "todo"
  };

  tasks.push(newTask);
  saveTasks(tasks);
  renderBoard(tasks);

  taskForm.reset();
});
