const STORAGE_KEY = "studyflow_state_v1";

const MODE_DURATIONS = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

const state = {
  tasks: [],
  filter: "all",
  activeTaskId: null,
  sessionsToday: 0,
  theme: "light",
  timer: {
    mode: "focus",
    remainingSeconds: MODE_DURATIONS.focus,
    intervalId: null,
  },
};

const els = {
  timerDisplay: document.getElementById("timer-display"),
  activeTaskLabel: document.getElementById("active-task-label"),
  startPauseBtn: document.getElementById("start-pause-btn"),
  resetBtn: document.getElementById("reset-btn"),
  modePills: document.querySelectorAll(".pill"),
  filterBtns: document.querySelectorAll(".filter-btn"),
  taskForm: document.getElementById("task-form"),
  taskTitle: document.getElementById("task-title"),
  taskCourse: document.getElementById("task-course"),
  taskPriority: document.getElementById("task-priority"),
  taskDue: document.getElementById("task-due"),
  taskList: document.getElementById("task-list"),
  emptyState: document.getElementById("empty-state"),
  sessionsCount: document.getElementById("sessions-count"),
  completedCount: document.getElementById("completed-count"),
  pendingCount: document.getElementById("pending-count"),
  themeToggle: document.getElementById("theme-toggle"),
};

/** Persist tasks, session counter, active task, and theme to localStorage. */
function saveState() {
  const payload = {
    tasks: state.tasks,
    activeTaskId: state.activeTaskId,
    sessionsToday: state.sessionsToday,
    theme: state.theme,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

/** Restore persisted state or seed sample academic tasks on first load. */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      state.tasks = [
        {
          id: crypto.randomUUID(),
          title: "Review Data Structures lecture notes",
          course: "CS201",
          priority: "high",
          dueDate: "",
          completed: false,
        },
        {
          id: crypto.randomUUID(),
          title: "Complete Calculus problem set #4",
          course: "MATH102",
          priority: "medium",
          dueDate: "",
          completed: false,
        },
      ];
      saveState();
      return;
    }
    const parsed = JSON.parse(raw);
    state.tasks = Array.isArray(parsed.tasks) ? parsed.tasks : [];
    state.activeTaskId = parsed.activeTaskId || null;
    state.sessionsToday = Number(parsed.sessionsToday) || 0;
    state.theme = parsed.theme === "dark" ? "dark" : "light";
  } catch {
    state.tasks = [];
  }
}

function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
}

function renderTimer() {
  els.timerDisplay.textContent = formatTime(state.timer.remainingSeconds);
  const activeTask = state.tasks.find((t) => t.id === state.activeTaskId);
  els.activeTaskLabel.textContent = activeTask
    ? `Focusing on: ${activeTask.title}`
    : "No active task selected";
  els.startPauseBtn.textContent = state.timer.intervalId ? "Pause" : "Start";
}

function renderStats() {
  const completed = state.tasks.filter((t) => t.completed).length;
  const pending = state.tasks.length - completed;
  els.sessionsCount.textContent = String(state.sessionsToday);
  els.completedCount.textContent = String(completed);
  els.pendingCount.textContent = String(pending);
}

function getFilteredTasks() {
  if (state.filter === "pending") return state.tasks.filter((t) => !t.completed);
  if (state.filter === "completed") return state.tasks.filter((t) => t.completed);
  return state.tasks;
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = `task-item${task.completed ? " completed" : ""}`;

  const left = document.createElement("div");
  left.className = "task-left";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark "${task.title}" as completed`);
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const info = document.createElement("div");
  info.className = "task-info";

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title;

  const meta = document.createElement("div");
  meta.className = "task-meta";

  const priorityBadge = document.createElement("span");
  priorityBadge.className = `badge badge-${task.priority}`;
  priorityBadge.textContent = task.priority;
  meta.appendChild(priorityBadge);

  if (task.course) {
    const courseSpan = document.createElement("span");
    courseSpan.textContent = task.course;
    meta.appendChild(courseSpan);
  }

  if (task.dueDate) {
    const dueSpan = document.createElement("span");
    dueSpan.textContent = `Due ${task.dueDate}`;
    meta.appendChild(dueSpan);
  }

  info.append(title, meta);
  left.append(checkbox, info);

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const focusBtn = document.createElement("button");
  focusBtn.type = "button";
  focusBtn.className = `btn-small${state.activeTaskId === task.id ? " active-focus" : ""}`;
  focusBtn.textContent = state.activeTaskId === task.id ? "Focusing" : "Focus";
  focusBtn.addEventListener("click", () => {
    state.activeTaskId = state.activeTaskId === task.id ? null : task.id;
    saveState();
    render();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-small";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  actions.append(focusBtn, deleteBtn);
  li.append(left, actions);
  return li;
}

function renderTasks() {
  const visibleTasks = getFilteredTasks();
  els.taskList.innerHTML = "";
  visibleTasks.forEach((task) => els.taskList.appendChild(createTaskElement(task)));
  els.emptyState.classList.toggle("hidden", visibleTasks.length > 0);
}

function render() {
  applyTheme();
  renderTimer();
  renderStats();
  renderTasks();
}

function toggleTask(id) {
  const target = state.tasks.find((t) => t.id === id);
  if (!target) return;
  target.completed = !target.completed;
  saveState();
  render();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter((t) => t.id !== id);
  if (state.activeTaskId === id) {
    state.activeTaskId = null;
  }
  saveState();
  render();
}

function stopTimer() {
  if (state.timer.intervalId) {
    clearInterval(state.timer.intervalId);
    state.timer.intervalId = null;
  }
}

function switchMode(mode) {
  stopTimer();
  state.timer.mode = mode;
  state.timer.remainingSeconds = MODE_DURATIONS[mode];
  els.modePills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.mode === mode);
  });
  renderTimer();
}

function toggleTimer() {
  if (state.timer.intervalId) {
    stopTimer();
    renderTimer();
    return;
  }

  state.timer.intervalId = setInterval(() => {
    if (state.timer.remainingSeconds > 0) {
      state.timer.remainingSeconds -= 1;
      renderTimer();
      return;
    }

    stopTimer();
    if (state.timer.mode === "focus") {
      state.sessionsToday += 1;
      saveState();
      renderStats();
    }
    switchMode(state.timer.mode === "focus" ? "short" : "focus");
  }, 1000);

  renderTimer();
}

els.taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = els.taskTitle.value.trim();
  if (!title) return;

  state.tasks.unshift({
    id: crypto.randomUUID(),
    title,
    course: els.taskCourse.value.trim(),
    priority: els.taskPriority.value,
    dueDate: els.taskDue.value,
    completed: false,
  });

  els.taskForm.reset();
  saveState();
  render();
});

els.modePills.forEach((pill) => {
  pill.addEventListener("click", () => switchMode(pill.dataset.mode));
});

els.filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.filter = btn.dataset.filter;
    els.filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    renderTasks();
  });
});

els.startPauseBtn.addEventListener("click", toggleTimer);
els.resetBtn.addEventListener("click", () => switchMode(state.timer.mode));
els.themeToggle.addEventListener("click", () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  saveState();
  applyTheme();
});

loadState();
render();
