import { saveTasks, loadTasks } from "./storage.js";
import { renderBoard } from "./render.js";

export function enableDragDrop(boardEl) {
  const taskLists = boardEl.querySelectorAll(".task-list");

  taskLists.forEach(list => {
    list.addEventListener("dragover", e => {
      e.preventDefault();
      const dragging = document.querySelector(".dragging");
      if (dragging) list.appendChild(dragging);
    });

    list.addEventListener("drop", () => {
      updateTaskStatus();
    });
  });
}

function updateTaskStatus() {
  const tasks = [];
  document.querySelectorAll(".task").forEach(taskEl => {
    tasks.push({
      id: taskEl.dataset.id,
      title: taskEl.querySelector("h3").textContent,
      description: taskEl.querySelector("p").textContent,
      status: taskEl.closest(".column").dataset.status
    });
  });
  saveTasks(tasks);
  renderBoard(tasks);
}
