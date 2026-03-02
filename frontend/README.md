# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.






//project readme
# Event Scraper Admin Dashboard

## 📌 Project Objective
This project scrapes events from Sydney, Australia and provides an admin dashboard to manage them.

## 🚀 Features
- Event scraping using Puppeteer
- MongoDB database storage
- Google OAuth authentication
- Admin protected dashboard
- Filter events (City, Keyword)
- Import event functionality
- Status badges (New, Updated, Inactive, Imported)
- Event preview modal

## 🛠 Tech Stack
- MongoDB
- Express.js
- React.js
- Node.js
- Passport Google OAuth
- Tailwind CSS
- Puppeteer

## 🔐 Authentication
Google OAuth 2.0 with session-based login.

## ▶ How to Run

### Backend
cd backend  
npm install  
npm start  

### Frontend
cd frontend  
npm install  
npm run dev  

---

Developed as a MERN stack assignment project.