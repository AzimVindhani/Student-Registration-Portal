# Student Registration Portal

A responsive React application for registering students and viewing submitted student records.

## Features

- Home, About, Student Registration, Student List, and Contact pages
- Navigation with React Router DOM
- Active menu item highlighting
- Student registration form using `useState`
- Shared student records displayed on the Student List page
- Total registered student count
- Footer on every page
- Responsive styling for desktop, tablet, and mobile screens
- GitHub Pages friendly routing with `HashRouter`

## Folder Structure

```text
src/
  components/
    Footer.jsx
    Navbar.jsx
  pages/
    About.jsx
    Contact.jsx
    Home.jsx
    StudentList.jsx
    StudentRegistration.jsx
  App.jsx
  main.jsx
  styles.css
```

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Build

```bash
npm run build
```

The production files will be created in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## GitHub Notes

The project includes a `.gitignore`, stable package metadata, and a Vite config with `base: "./"` so the build works well when hosted from a GitHub repository or GitHub Pages.
