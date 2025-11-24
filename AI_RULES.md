# AI Rules for Rede Application

This document outlines the core technologies and best practices for developing the Rede application.

## Tech Stack Overview

*   **Frontend Framework:** React 19 for building dynamic user interfaces.
*   **Language:** TypeScript for type safety, improved code quality, and better developer experience.
*   **Build Tool:** Vite for a fast development server and optimized production builds.
*   **Routing:** React Router DOM for declarative client-side routing.
*   **Styling:** Tailwind CSS for utility-first styling, ensuring responsive and consistent designs.
*   **UI Components:** shadcn/ui for pre-built, accessible, and customizable UI components.
*   **Icons:** Lucide React for a comprehensive set of SVG icons.
*   **Class Utilities:** `clsx` and `tailwind-merge` (via `cn` utility) for intelligently combining Tailwind classes.
*   **Date Management:** `date-fns` for efficient date parsing, formatting, and manipulation.
*   **HTTP Client:** `axios` for making API requests.
*   **Animations:** `framer-motion` for declarative animations and transitions.

## Library Usage Rules

To maintain consistency and efficiency, please adhere to the following guidelines when using libraries:

*   **React:** Always use React for building all UI components.
*   **TypeScript:** All new files and modifications should be written in TypeScript (`.ts` or `.tsx`).
*   **Vite:** Leverage Vite's features for development and building. Do not introduce other build tools.
*   **React Router DOM:** Manage all application routing using `react-router-dom`. Keep route definitions primarily in `src/App.tsx`.
*   **Tailwind CSS:** All styling must be done using Tailwind CSS utility classes. Avoid writing custom CSS files unless absolutely necessary for global styles (e.g., `src/index.css`).
*   **shadcn/ui:** Prioritize using components from `src/components/ui` (shadcn/ui). If a component requires significant customization that cannot be achieved with props or Tailwind classes, create a new component that wraps or extends the shadcn/ui component, rather than modifying the original shadcn/ui file.
*   **Lucide React:** Use icons exclusively from the `lucide-react` library.
*   **`cn` Utility:** For combining multiple Tailwind classes, especially conditionally, always use the `cn` utility function from `src/lib/utils.ts`.
*   **`date-fns`:** Any operations involving dates (formatting, calculations, comparisons) should use `date-fns`.
*   **`axios`:** Use `axios` for all HTTP requests to interact with backend APIs.
*   **`framer-motion`:** Implement animations and transitions using `framer-motion` for a consistent and performant experience.
