# StudyFlow — Academic Task & Focus Planner

## Project Description

**StudyFlow** is a lightweight, browser-based academic productivity web application designed to help students organize coursework, prioritize assignments, and stay focused using a built-in Pomodoro timer. It pairs a coursework task manager with customizable focus and break intervals, allowing students to link an active task directly to their current study session without external dependencies or backend setup.

## Technologies Used

- **HTML5** — Semantic page structure and accessible form/timer controls (`index.html`)
- **CSS3** — Responsive CSS Grid/Flexbox layout, custom properties (CSS variables), and light/dark theme support (`styles.css`)
- **JavaScript (ES6+)** — Client-side state management, Pomodoro interval timer, task filtering, and DOM rendering (`app.js`)
- **Web Storage API (`localStorage`)** — Persistent client-side storage for tasks, completed session counts, active focus task, and theme preference

## Features

- **Coursework Task Manager**: Add tasks with a title, course code (e.g., `CS201`), priority level (`High`, `Medium`, `Low`), and optional due date.
- **Task Filtering & Completion**: Mark tasks complete/incomplete, delete tasks, and filter between `All`, `Pending`, and `Completed` views.
- **Pomodoro Focus Timer**: Switch between **Focus (25m)**, **Short Break (5m)**, and **Long Break (15m)** modes with Start, Pause, and Reset controls.
- **Active Task Linking**: Click **Focus** on any task to display it under the timer during your study block.
- **Live Session & Progress Stats**: Automatically tracks completed Pomodoro sessions alongside completed and pending task counts.
- **Light & Dark Theme Toggle**: Switch themes with one click; preferences persist across reloads.
- **Zero-Dependency Persistence**: All data is saved automatically in `localStorage`.

## Project Structure

```text
ac3/
├── index.html      # Application markup and dashboard layout
├── styles.css      # Styling, responsive rules, and light/dark themes
├── app.js          # Application state, timer logic, and task CRUD
├── .gitignore      # Ignored local/OS files
└── README.md       # Project documentation
```

## Execution Instructions

### Option 1: Open Directly in a Browser

1. Clone or download this repository:
   ```bash
   git clone https://github.com/anantanu25/ac3.git
   cd ac3
   ```
2. Open `index.html` directly in any modern web browser (Chrome, Firefox, Safari, or Edge).

### Option 2: Run with a Local Development Server

1. Navigate to the project directory:
   ```bash
   cd ac3
   ```
2. Start a local static HTTP server using Python or Node.js:
   - **Using Python 3:**
     ```bash
     python3 -m http.server 8080
     ```
   - **Using Node.js:**
     ```bash
     npx serve -l 8080
     ```
3. Open your browser and visit `http://localhost:8080`.
