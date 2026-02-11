📝 Tasky: React + Tailwind To-Do App
Welcome! This is a simple, high-performance To-Do application built with React and Vite. It’s designed to help you stay organized while keeping your data safe right in your browser.

🚀 How to Run It Locally
Follow these steps to get the app up and running on your machine:

Clone the project (or download the files) to your local folder.

Open your terminal in that folder and install the dependencies:

Bash
npm install
Launch the development server:

Bash
npm run dev
Open your browser: Click the link shown in your terminal (usually http://localhost:5173).

✨ Key Features
Persistent Storage: We use localStorage, so your tasks won't vanish if you refresh the page or close your browser.

Smart Filtering: Quickly toggle between All, Active, and Completed tasks to focus on what matters.

Inline Editing: Just click on a task's title or description to pull it back into the form for a quick update.

Safety First: A confirmation prompt ensures you don't accidentally delete a task you still need.

🛠️ Built With
React: For the interactive UI.

Vite: For a lightning-fast development environment.

Tailwind CSS: For clean, modern, and responsive styling.

💡 Things to Consider
Browser-Specific: Since the app uses localStorage, your tasks are saved to the specific browser you are using (e.g., if you add tasks in Chrome, they won't appear in Firefox).

Form Validation: You can't add a "ghost" task—the app requires both a title and a description to keep your list meaningful.