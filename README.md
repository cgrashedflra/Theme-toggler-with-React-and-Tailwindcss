# 🌙 React + Tailwind Theme Toggler

A tiny capstone project I built while learning React and Tailwind CSS — fully from docs, step by step.

This is a simple **light/dark mode toggle app** using React state and Tailwind’s `dark:` utilities. Small project, but a solid foundation before building something bigger, inshaAllah.

---

## 🚀 Features

* Toggle between **Light 🌞 / Dark 🌙 mode**
* Uses **React `useState` + `useEffect`**
* Tailwind CSS **dark mode (class-based)**
* Clean and minimal UI
* Beginner-friendly structure

---

## 🧠 What I Learned

* How to use `useState` to manage UI state
* How `useEffect` syncs state with the DOM
* How Tailwind’s `dark:` variant works
* How `document.documentElement.classList` controls global theme
* Difference between **DOM manipulation vs React state-driven UI**

---

## ⚙️ How It Works

1. React state (`dark`) tracks current theme
2. On toggle:

   * State changes (`true/false`)
3. `useEffect` runs:

   * Adds/removes `dark` class on `<html>`
4. Tailwind applies styles like:

   ```html
   bg-white dark:bg-black
   ```

---

## 📦 Tech Stack

* React
* Tailwind CSS

---

## 🛠️ Setup

```bash
git clone <your-repo-link>
cd <your-repo-name>
npm install
npm run dev
```

---

## 📸 Preview

> Simple UI with a toggle button and dynamic background/text color

---

## 🎯 Purpose

This project is a **practice step** — a small checkpoint before building larger, more complex applications.

> “Start small, understand deeply, then build big.”

---

## 🔥 Next Steps

* Add **localStorage** to persist theme
* Add **system theme detection**
* Convert into a **Next.js app**
* Build a full **design system**

---

## 🤲 Note

Built with intention to learn properly, not just copy-paste.
InshaAllah, bigger and more powerful projects are coming next.

---

## 📜 License

Open for learning and inspiration.
