import { createElement } from "./dom.js";

export function renderBoard(tasks) {
  // Clear all lists
  document.querySelectorAll(".task-list").forEach(list => (list.innerHTML = ""));

  tasks.forEach(task => {
    const card = createElement("div", {
      className: "task",
      attrs: { draggable: "true", "data-id": task.id }
    });

    const title = createElement("h3", { textContent: task.title });
    const desc = createElement("p", { textContent: task.description });

    card.appendChild(title);
    card.appendChild(desc);

    card.addEventListener("dragstart", () => card.classList.add("dragging"));
    card.addEventListener("dragend", () => card.classList.remove("dragging"));

    document.getElementById(task.status).appendChild(card);
  });
}
