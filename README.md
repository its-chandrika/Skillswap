# SkillSwap – Share What You Know, Learn What You Love

A clean, responsive, beginner-friendly **student-to-student skill exchange web application** built using pure **HTML5**, **CSS3**, and **Vanilla JavaScript** with browser `LocalStorage` persistence.

> **Important Demonstration Notice:**  
> This version of SkillSwap is a **frontend-only demonstration**. All student profiles, offered skills, wanted skills, and exchange requests are saved locally in your browser's `LocalStorage`. There is **no real backend server or secure authentication**—do not enter real passwords or sensitive personal information.

---

## Project Overview

College students often excel at different subjects—one student knows C Programming well, while another is confident in Java, UI/UX Design, or Video Editing. **SkillSwap** provides a simple peer-to-peer platform where students list the skills they can teach, add skills they want to learn, discover mutual skill matches, and manage skill exchange requests.

---

## Problem Statement

Many college students want to learn practical skills outside the standard syllabus (such as web development, cybersecurity basics, or graphic design) but struggle to find affordable mentorship or study partners. Meanwhile, capable peers on the same campus lack an easy way to share what they know and trade knowledge reciprocally.

---

## Objectives

- Encourage collaborative, peer-to-peer learning among college students.
- Help students discover mutual skill matches (for example, Student A teaches **C Programming** & wants **Java**, while Student B teaches **Java** & wants **C Programming**).
- Provide a clean, mobile-friendly web interface that works seamlessly on Android phones, tablets, and desktops.
- Demonstrate core frontend engineering skills using pure HTML5, CSS3, and Vanilla JavaScript without heavy frameworks.

---

## Main Features

- **Landing Homepage**: Clear value proposition, featured demonstration student profiles, popular skill categories, 3-step workflow, and live session statistics.
- **Demonstration Registration & Login**: Student registration and login stored in browser `LocalStorage`, input validation, logout support, and one-click Demo Student sign-in (`Diya Patel`).
- **Student Profile Management**: View and edit student details (name, college, department, year of study, short introduction) and add, edit, or remove skills to teach and skills to learn.
- **Offer a Skill Form**: Publish new skills across 8 categories (*Programming, Web Development, Cybersecurity, Designing, Communication, Video Editing, Data Science, Other Skills*) with skill level and Online/In-person learning mode.
- **Explore Skills Directory**: Search by skill name or student, filter by category, skill level, and learning mode, with graceful empty states and duplicate-request prevention.
- **Skill Matching Engine**: Compares offered and wanted skills using pure JavaScript logic to highlight **Mutual Matches (100%)** and **Partial Matches (65%)**.
- **Exchange Request Manager**: Send exchange requests, view sent and received requests, accept or reject incoming requests, cancel pending outgoing requests, and track accepted exchanges.
- **Personalized Dashboard**: Overview KPI cards, profile readiness and exchange activity progress bars, recommended matches, and recently added skills.
- **About & Contact Page**: Explains peer-to-peer learning benefits and includes a validated frontend-only demonstration contact form.

---

## Technologies Used

- **HTML5** – Semantic markup (`header`, `main`, `section`, `article`, `footer`, accessible forms and labels)
- **CSS3** – Custom properties, Flexbox, CSS Grid, responsive breakpoints, smooth transitions
- **Vanilla JavaScript (ES6+)** – DOM manipulation, filtering, skill matching algorithm, and `LocalStorage` persistence

---

## Project Folder Structure

```text
SkillSwap/
├── index.html      # Main HTML5 structure and page sections
├── style.css       # Responsive blue, purple, and white stylesheet
├── script.js       # Skill matching, LocalStorage state, and UI handlers
└── README.md       # Project documentation
```

---

## Instructions to Run the Project

### Option 1: Replit (Mobile or Desktop)
1. Create a new **HTML, CSS, JS** Repl on Replit.
2. Upload or copy `index.html`, `style.css`, `script.js`, and `README.md` into the Repl root.
3. Click **Run** to launch the live preview.

### Option 2: Local Computer (VS Code / Browser)
1. Clone or download this repository.
2. Open the folder in VS Code and start **Live Server** (or run `npx serve` / `npm run dev` if using the Vite workspace).
3. Open the local URL in your browser.

---

## Screenshots

Add screenshots of your running application here before publishing to GitHub:

- `screenshots/homepage.png` – Landing page and featured student profiles
- `screenshots/explore-skills.png` – Search and filter skill directory
- `screenshots/skill-matches.png` – Mutual skill matching and exchange requests
- `screenshots/dashboard.png` – Personalized student dashboard

---

## Future Enhancements

- Connect to a real backend database (such as PostgreSQL or Firebase Firestore) with proper password hashing and email verification.
- Add real-time chat or session scheduling between matched students.
- Support peer ratings and verified skill badges after completed exchanges.
- Add campus-specific filtering by university or college domain.
