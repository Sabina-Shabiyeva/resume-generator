# Resume Generator

A modern Resume Generator application built with **React**, **Formik**, and **Tailwind CSS**. This tool allows users to input their professional data, upload a profile photo, and generate a downloadable PDF version of their resume after saving their progress.

## Features

- **Manual Sync Preview:** Update the resume preview instantly by clicking the "Save" button.
- **Photo Upload:** Support for profile pictures with base64 encoding and "remove photo" functionality.
- **Dynamic Sections:** Add or remove multiple work experiences, education details, skills, and projects dynamically.
- **PDF Export:** High-quality PDF generation using `react-to-print` via the browser's print engine.
- **Form Validation:** Comprehensive form handling and data validation using **Formik** and **Yup**.
- **Clean UI:** Minimalist and professional design with a dark-themed sidebar and clean white resume output.

## Tech Stack

- **Frontend:** React 19
- **Styling:** Tailwind CSS
- **Form Management:** Formik
- **Validation:** Yup
- **PDF Generation:** `react-to-print`
- **Icons:** Lucide React / Custom Emoji Icons
- **Bundler:** Vite

## Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/Sabina-Shabiyeva/resume-generator.git](https://github.com/Sabina-Shabiyeva/resume-generator.git)
    cd resume-generator
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

## Project Structure

```text
src/
├── features/
│   └── resume/           # Resume logic, validation schemas, and hooks
├── shared/
│   ├── components/       # UI Components (Input, Button, Card, Avatar)
├── components/           # Main Form and Preview components
└── App.jsx               # Main application entry
```
