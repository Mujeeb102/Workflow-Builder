# Workflow Builder

Workflow Builder is a lightweight, client-side web application for building simple, sequential workflows. It provides a clean drag-and-drop interface to create a series of actions, configure them, and visualize the final flow.

## Features

- **Drag-and-Drop Interface**: Easily add new workflow steps from the block palette.
- **Node-Based Workflow**: Build workflows by connecting different types of nodes (Send Email, Wait, Send WhatsApp).
- **In-Modal Editing**: Click on any node to edit its properties in a clean modal form.
- **Client-Side Persistence**: Your workflow is automatically saved in your browser's local storage.
- **Simulation**: Preview the entire workflow sequence in a clear, step-by-step view.
- **Export to JSON**: Export your created workflow as a JSON file.

## Setup Instructions

To run this project locally, follow these steps:

1.  **Install Dependencies**:
    Open your terminal in the project root and run:

    ```bash
    npm install
    ```

2.  **Run the Development Server**:
    After the installation is complete, run:

    ```bash
    npm run dev
    ```

3.  **Open the App**:
    Navigate to `http://localhost:9002` in your web browser to use the application.

---

## Design Decisions

This application is built with Next.js, React, and TypeScript, using `shadcn/ui` for components and Tailwind CSS for styling. The architecture is designed to be simple, client-side focused, and easily understandable.

### 1. Data Structure

The core of the application revolves around a single data structure: the `WorkflowNode`. This structure is defined in `src/lib/types.ts`.

- **`WorkflowNode[]`**: The entire workflow is represented as an array of `WorkflowNode` objects. This simple array structure makes it easy to render, update, and persist the workflow in a sequential order.
- **`NodeType`**: A string literal type that defines the kind of node (e.g., `'send-email'`).
- **`props`**: A flexible object that holds the specific configuration for each node type (e.g., `subject` and `body` for an email node).

### 2. State Handling

All application state is managed on the client-side using React hooks and the Context API.

- **`useWorkflow` Hook (`src/hooks/use-workflow.ts`)**: This custom hook is the "brain" of the application. It encapsulates all the core logic:

  - Manages the `nodes` array using `useState`.
  - Handles adding, updating, and removing nodes.
  - Uses `useEffect` to automatically save the `nodes` array to the browser's `localStorage`, providing persistence across sessions.
  - Provides the `exportWorkflow` function.

- **`WorkflowProvider` (`src/components/workflow/workflow-provider.tsx`)**: This component uses the `useWorkflow` hook and wraps the main application. It uses a React Context to provide the workflow state (the `nodes` array) and the manipulation functions (`addNode`, `updateNode`, etc.) to all child components that need them, avoiding the need to pass props down through many levels.

### 3. Component Breakdown

The UI is broken down into logical, reusable components.

- **`app/page.tsx`**: The main entry point that assembles the primary layout, wrapping everything in the `WorkflowProvider`.
- **`Header`**: The top bar of the application, containing the title and global actions like "Simulate" and "Export".
- **`Sidebar`**: The left panel that displays the available node types (`NodePaletteItem`) that users can drag onto the canvas.
- **`Canvas`**: The main content area where the workflow is built. It handles the drop events to add new nodes to the workflow state.
- **`CanvasNode`**: Represents a single node in the workflow on the canvas. It displays a summary of the node's properties and includes the "Edit" and "Delete" buttons.
- **`NodeEditModal`**: A generic dialog that hosts the specific form for the node being edited. This keeps the canvas clean and separates the display logic from the editing logic.
- **`nodes/*.tsx` forms**: These are the specific forms for each node type (e.g., `EmailNodeForm`). They manage their own local state while editing and only update the global state via the `updateNode` function when the "Save" button is clicked.

---

## Known Limitations or Tradeoffs

- **No Reordering**: The application was simplified to remove drag-and-drop reordering. Nodes currently appear in the order they are created. This simplifies state management significantly.
- **Client-Side Only**: The entire application runs in the browser. There is no backend, so workflows are not executable. The "Simulate" and "Export" features provide a preview and a data representation of the workflow, respectively.
- **Simple Sequential Flow**: The workflow is strictly linear. There is no support for branching, conditional logic, or parallel execution paths.
- **No Real-Time Collaboration**: Since state is managed in `localStorage`, the application is for a single user and does not support real-time collaboration.
