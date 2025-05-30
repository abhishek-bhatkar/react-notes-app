# react-notes-app

This is a feature-rich note-taking application built with React. It allows users to create, edit, and manage their notes effectively. Key features include markdown support for rich text formatting, the ability to tag notes for organization, and persistence using the browser's local storage, ensuring your notes are saved directly in your browser.

## Table of Contents
- [Introduction](#react-notes-app)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Features](#features)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

Note taking application using react.

<h2 align="center"><a href="https://note-v1.netlify.app/">Link to app</a></h2>

## Technologies Used
- **Vite + React:** Powers the core user interface and development build process, offering a fast and modern development experience.
- **TypeScript:** Adds static typing to JavaScript, enhancing code quality, readability, and developer productivity.
- **React-Bootstrap:** Provides pre-built Bootstrap components that integrate seamlessly with React for a responsive design.
- **react-select:** A flexible and customizable select input control, likely used for implementing note tagging.
- **react-markdown:** Enables rendering of Markdown syntax, allowing users to format their notes with rich text elements.
- **Browser Local Storage:** Utilized to persist note data directly within the user's web browser, making notes accessible across sessions without needing a backend.

## Getting Started

### Prerequisites
Make sure you have Node.js and npm (or Yarn) installed on your system. You can download Node.js from [https://nodejs.org/](https://nodejs.org/). npm comes bundled with Node.js.

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/react-notes-app.git 
   # Please replace this URL with the actual URL of your repository!
   ```
2. **Navigate to the project directory:**
   ```bash
   cd react-notes-app
   ```
3. **Install dependencies:**
   ```bash
   npm install
   # or if you prefer yarn:
   # yarn install
   ```

### Running the Application
Once the dependencies are installed, you can start the development server:
```bash
npm run dev
# or if you prefer yarn:
# yarn dev
```
This will typically start the application and make it accessible at `http://localhost:5173` (the default Vite port, but it might vary). Check your terminal output for the exact URL.

## Features
- **Create Notes:** Easily add new notes with a title and content.
- **Edit Notes:** Modify existing notes to update information.
- **Delete Notes:** Remove notes that are no longer needed.
- **Markdown Support:** Write notes using Markdown for rich text formatting (e.g., bold, italics, lists, links, code blocks).
- **Tagging System:** Organize notes by adding tags and filter notes by tags.
- **Local Storage Persistence:** Notes are saved in the browser's local storage, ensuring data is retained between sessions.
- **Responsive Design:** The application is designed to work well on different screen sizes.
- **Search/Filter Notes:** Quickly find notes by searching for keywords or filtering by tags.

## Project Structure
```
react-notes-app/
├── public/             # Static assets (icons, images, etc.)
├── src/                # Main source code
│   ├── App.tsx           # Main application component, routing setup
│   ├── EditNote.tsx    # Component/Page for editing a specific note
│   ├── NewNote.tsx     # Component/Page for creating a new note
│   ├── Note.tsx        # Component/Page for displaying a single note
│   ├── NoteForm.tsx    # Component for the note editing/creation form
│   ├── NoteLayout.tsx  # Component for note-specific layout
│   ├── NoteList.module.css # CSS Modules for NoteList component
│   ├── NoteList.tsx    # Component for displaying the list of notes
│   ├── main.tsx          # Entry point of the React application
│   └── useLocalStorage.ts # Custom hook for local storage interaction
├── .gitignore          # Specifies intentionally untracked files that Git should ignore
├── index.html          # Main HTML page for the Vite app
├── package.json        # Project metadata, dependencies, and scripts
├── README.md           # This file!
└── vite.config.ts      # Vite configuration file
```

## Usage
### Creating a New Note:
- To create a new note, click on the 'Create' or 'New Note' button (typically found on the main page).
- You'll be taken to a form where you can enter a title for your note and the main content.
- Use Markdown syntax in the content area for formatting (e.g., `# Heading`, `**bold**`, `*italic*`, `- list item`).
- You can also add tags to your note by typing them into the tags field and selecting them.
- Click 'Save' to store your note.

### Viewing Notes:
- The main page displays a list of all your saved notes.
- You can filter these notes using the search bar (by title or content) or by selecting tags.

### Editing a Note:
- To edit an existing note, click on the note card from the list.
- This will open the note view. Click the 'Edit' button.
- Modify the title, content, or tags as needed.
- Click 'Save' to update the note.

### Deleting a Note:
- To delete a note, navigate to the note you wish to remove (either by clicking on it from the list and then finding a delete button, or directly from the list if a delete option is available there - adjust based on typical app flow).
- Confirm the deletion when prompted.

### Markdown Preview:
- As you type or edit a note's content, a live preview of the rendered Markdown may be shown, or the content will be rendered as Markdown when viewing the note.

## Contributing
Contributions are welcome! If you have suggestions for improvements or want to fix a bug, please follow these steps:

1.  **Fork the repository.**
2.  **Create a new branch for your feature or bug fix:**
    ```bash
    git checkout -b feature/your-feature-name
    # or
    git checkout -b fix/your-bug-fix-name
    ```
3.  **Make your changes.** Ensure your code follows the project's style and that you test your changes thoroughly.
4.  **Commit your changes:**
    ```bash
    git commit -m "Add: Brief description of your feature"
    # or
    git commit -m "Fix: Brief description of your bug fix"
    ```
5.  **Push to your forked repository:**
    ```bash
    git push origin feature/your-feature-name
    ```
6.  **Open a Pull Request** to the main repository. Please provide a clear description of the changes you've made.

We appreciate your help in making this project better!

## License
This project is currently not under a specific license.

It is recommended to add a `LICENSE` file to the project (e.g., an MIT License) and update this section to reflect the chosen license. For example:

'This project is licensed under the MIT License. See the [LICENSE](LICENSE.md) file for details.'
