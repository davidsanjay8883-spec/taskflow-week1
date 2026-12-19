// TaskFlow - Week 2
// The tasks array is the single source of truth. We change it, then call render().

const statuses = ["todo", "doing", "done"];
const priorityLabels = { low: "Low", medium: "Medium", high: "High" };

let tasks = [
  { id: 1, title: "Design the login screen", priority: "high", status: "todo", due: "2026-12-18" },
  { id: 2, title: "Write the project README", priority: "low", status: "todo", due: "2026-12-22" },
  { id: 3, title: "Build the board layout", priority: "high", status: "doing", due: "2026-12-14" },
  { id: 4, title: "Pick colours for priority labels", priority: "medium", status: "doing", due: "2026-12-15" },
  { id: 5, title: "Set up the Git repository", priority: "low", status: "done", due: "2026-12-11" }
];

const board = document.getElementById("board");
const form = document.getElementById("add-task-form");
const titleInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");

// ---------- Helpers ----------

// Stops a typed title like <b>hi</b> from being treated as real HTML.
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(isoDate) {
  const date = new Date(isoDate + "T00:00:00");
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function actionButton(action, id, label, icon, disabled) {
  return `<button class="icon-button" type="button" data-action="${action}" data-id="${id}"
            aria-label="${label}" ${disabled ? "disabled" : ""}>${icon}</button>`;
}

// Builds the HTML for ONE card from ONE task object.
function cardHTML(task) {
  const position = statuses.indexOf(task.status);
  const due = task.due ? formatDate(task.due) : "No due date";
  const arrow = '<svg class="icon"><use href="#i-arrow"/></svg>';
  const arrowBack = '<svg class="icon icon-flip"><use href="#i-arrow"/></svg>';
  const trash = '<svg class="icon"><use href="#i-trash"/></svg>';

  return `
    <article class="task-card" data-id="${task.id}">
      <div class="task-top">
        <span class="priority priority-${task.priority}">${priorityLabels[task.priority]}</span>
      </div>
      <h3 class="task-title" title="Double-click to edit">${escapeHtml(task.title)}</h3>
      <div class="task-footer">
        <span class="task-due"><svg class="icon"><use href="#i-calendar"/></svg>${due}</span>
        <div class="task-actions">
          ${actionButton("left", task.id, "Move left", arrowBack, position === 0)}
          ${actionButton("right", task.id, "Move right", arrow, position === statuses.length - 1)}
          ${actionButton("delete", task.id, "Delete task", trash, false)}
        </div>
      </div>
    </article>`;
}

// ---------- render(): rebuild the whole board from the tasks array ----------

function render() {
  statuses.forEach(function (status) {
    const list = document.querySelector('.task-list[data-status="' + status + '"]');
    const columnTasks = tasks.filter(function (task) { return task.status === status; });

    list.innerHTML = columnTasks.length
      ? columnTasks.map(cardHTML).join("")
      : '<p class="empty-state">No tasks here</p>';

    document.querySelector('[data-count="' + status + '"]').textContent = "(" + columnTasks.length + ")";
  });
  renderStats();
}

function renderStats() {
  const total = tasks.length;
  const doing = tasks.filter(function (t) { return t.status === "doing"; }).length;
  const done = tasks.filter(function (t) { return t.status === "done"; }).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-doing").textContent = doing;
  document.getElementById("stat-done").textContent = done;
  document.getElementById("stat-percent").textContent = percent + "%";
  document.getElementById("progress-fill").style.width = percent + "%";
}

// ---------- Add a task ----------

form.addEventListener("submit", function (event) {
  event.preventDefault(); // no page reload

  const title = titleInput.value.trim();
  if (title === "") {
    titleInput.classList.add("has-error");
    titleInput.placeholder = "Please type a task title";
    titleInput.focus();
    return; // reject empty titles
  }

  tasks.push({
    id: Date.now(), // quick unique id
    title: title,
    priority: prioritySelect.value,
    status: "todo",
    due: ""
  });

  titleInput.value = "";
  render();
});

titleInput.addEventListener("input", function () {
  titleInput.classList.remove("has-error");
  titleInput.placeholder = "What needs to be done?";
});

// ---------- Move and delete: ONE listener on the board (event delegation) ----------

board.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return; // click was not on one of our buttons

  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  const task = tasks.find(function (t) { return t.id === id; });
  if (!task) return;

  if (action === "left" || action === "right") {
    const newIndex = statuses.indexOf(task.status) + (action === "right" ? 1 : -1);
    if (newIndex >= 0 && newIndex < statuses.length) {
      task.status = statuses[newIndex];
    }
  } else if (action === "delete") {
    if (confirm('Delete "' + task.title + '"?')) {
      tasks = tasks.filter(function (t) { return t.id !== id; });
    }
  }

  render();
});

// ---------- Stretch goal: double-click a title to edit it ----------

board.addEventListener("dblclick", function (event) {
  const titleElement = event.target.closest(".task-title");
  if (!titleElement) return;

  const id = Number(titleElement.closest(".task-card").dataset.id);
  const task = tasks.find(function (t) { return t.id === id; });
  const newTitle = prompt("Edit task title:", task.title);

  if (newTitle !== null && newTitle.trim() !== "") {
    task.title = newTitle.trim();
    render();
  }
});

render(); // draw the board for the first time
