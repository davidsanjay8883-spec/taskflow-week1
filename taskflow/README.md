# TaskFlow: Collaborative Sprint & Kanban Workspace

A browser-based Kanban board built during my SkillMe web development internship.

## Week 1: Static layout
- Dark dashboard UI with sidebar, summary cards and filter pills
- Three columns (To Do, In Progress, Done) using CSS Grid
- Colour-coded priority labels using CSS variables
- Responsive: layout stacks below 700px

## Week 2: JavaScript
- Tasks live in a `tasks` array (single source of truth); `render()` rebuilds the board from it
- Add tasks with the form (empty titles are rejected, no page reload)
- Move cards left and right between all three columns
- Delete a task after a `confirm()` message
- Column counts and summary cards always match the data
- One click listener on the board handles every button (event delegation)
- Stretch goal: double-click a task title to edit it

## Run it
Open `index.html` in a browser.

## Files
```
index.html   page structure
style.css    layout and styling
script.js    app logic (tasks array, render, events)
```
