# Ratul Karim Portfolio

This is a personal portfolio and academic application website for Ratul Karim, generated using React, Tailwind CSS, and Vite.

## Overview
This application serves as a single-page digital resume and statement of intent for the MSc in Digital Marketing and Analytics at South East Technological University (SETU). 

It features sections on:
*   **Statement of Intent**
*   **Professional Experience**
*   **Education**
*   **Personal Details**
*   **Family Background**

## Tech Stack
*   **Framework:** React 19
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS 4
*   **Icons:** Lucide React
*   **Animations:** Motion (Framer Motion)
*   **Language:** TypeScript

## Getting Started

To run this project locally, follow these steps:

1.  **Extract the files** containing the project or clone the repository if exported.
2.  **Install dependencies** using npm:
    ```bash
    npm install
    ```
3.  **Start the development server**:
    ```bash
    npm run dev
    ```
4.  **Build for production**:
    ```bash
    npm run build
    ```

## Architecture

*   **`src/App.tsx`**: The main React component that layouts the entire page. It utilizes a grid system to separate the main content (Experience & Education) from the sidebar (Personal & Family).
*   **`src/index.css`**: Inherits the Tailwind CSS framework via the `@import "tailwindcss";` directive and defines custom font configurations (Inter).
*   **`public/profile.jpg`**: A placeholder or specific image for the user's avatar.

## Exporting
You can download the entire source code of this completed application from the settings menu (the share/gear icon at the top right) in Google AI Studio by exporting it to GitHub, or downloading it directly as a ZIP file.
