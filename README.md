# 📝 Task Management Application

A simple yet powerful **Task Management Application** built using **React** and **TypeScript**.  
This project allows users to **create**, **edit**, **complete**, **delete**, and **filter** tasks in an intuitive and visually appealing interface.

---

## 🚀 Features

### ✅ Core Features
- **Task List:** View all tasks with their completion status.  
- **Add Task:** Add new tasks using an input field and button.  
- **Mark as Completed:** Toggle a task’s status between completed and incomplete.  
- **Edit Task:** Update the title of an existing task.  
- **Delete Task:** Remove tasks from the list.  
- **State Management:** Efficient handling of state using React hooks (`useState`, `useEffect`, etc.).

### 💡 Additional Features
- **Persistence:** Tasks are saved to **Local Storage**, ensuring they persist after page reloads.  
- **Task Filters:** Filter tasks by **All**, **Completed**, or **Incomplete**.  
- **Animations:** Smooth transitions for adding, updating, and deleting tasks to improve user experience.

---

## 🧩 Component Structure

| Component | Responsibility |
|------------|----------------|
| `App` | Root component managing global state and layout. |
| `AddTaskForm` | Handles new task input and submission. |
| `TaskList` | Displays a list of all task items. |
| `TaskItem` | Represents a single task with edit, delete, and complete options. |
| `TaskFilter` *(optional)* | Filters tasks by status (all/completed/incomplete). |

---

## 🧠 Key Concepts Demonstrated
- **React + TypeScript Integration**
- **Reusable Component Architecture**
- **State Management using React Hooks**
- **Event Handling & Conditional Rendering**
- **Local Storage Persistence**
- **CSS Styling & Animations**

---

## 🖼️ UI/UX

The application design follows the provided **Figma design**.  
It emphasizes:
- Clean and minimalistic layout  
- Accessible color contrast  
- Responsive design  
- Smooth user interactions  

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (version ≥ 16)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Steps

```bash
# Clone the repository
git clone https://github.com/yourusername/task-management-app.git

# Navigate into the project folder
cd task-management-app

# Install dependencies
npm install
# or
yarn install

# Start the development server
npm run dev
# or
yarn dev
