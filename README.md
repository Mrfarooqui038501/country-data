# 🌍 Where in the World?

A modern REST Countries Explorer built with React, Tailwind CSS, and Material UI, allowing users to explore countries worldwide with search, filters, sorting, pagination, and dark mode support.

## 🚀 Live Demo

```
https://react-country-project-arman.netlify.app/

## 📸 Preview

- Light & Dark Mode
- Responsive (Mobile / Tablet / Desktop)
- Country cards & detailed view

## ✨ Features

### 🌐 Country Exploration
- View all countries with flag, population, region & capital
- Click on a country to view detailed information

### 🔍 Search & Filters
- Search countries by name
- Filter by Region
- Conditional Sub-Region filter (appears only when applicable)
- Sort countries by:
  - Population
  - Area

### 📄 Pagination
- Prev / Next pagination
- Total page count display
- Pagination resets on filter/search change

### 🌙 Dark Mode
- Global dark/light theme toggle
- Theme persists using `localStorage`
- Works across all pages & components

### 📱 Fully Responsive
- Mobile-first design
- Optimized layout for small screens
- Desktop grid layout for better readability

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| React (Vite) | Frontend framework |
| React Router | Routing |
| Tailwind CSS | Styling & responsive design |
| Material UI (MUI) | Card components |
| REST Countries API | Data source |
| React Icons | Theme icons |
| Context API | Theme management |

## 📂 Project Structure

```
src/
├── components/
│   ├── CountryCard.jsx
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── RegionFilter.jsx
│   ├── SubRegionFilter.jsx
│   └── SortSelect.jsx
│
├── context/
│   └── ThemeContext.jsx
│
├── pages/
│   ├── Home.jsx
│   └── CountryDetails.jsx
│
├── services/
│   └── countriesAPI.js
│
├── App.jsx
├── main.jsx
└── index.css
```

## 🔗 API Reference

**REST Countries API**

```
https://restcountries.com/v3.1/all
https://restcountries.com/v3.1/alpha/{code}
```

**Fields used:**
- name
- flags
- region
- subregion
- population
- area
- capital
- borders
- currencies
- languages

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Mrfarooqui038501/country-data.git
```

### 2️⃣ Navigate to the project

```bash
cd rest-countries-app
```

### 3️⃣ Install dependencies

```bash
npm install
```

### 4️⃣ Start development server

```bash
npm run dev
```

App will run on:

```
http://localhost:5173
```

## 🧠 Key Learnings

- Conditional UI rendering (Sub-Region filter)
- Global state management using Context API
- Dark mode with Tailwind + localStorage
- Sorting & pagination logic
- Responsive layouts with Tailwind & MUI
- API data handling and edge cases

## 📌 Future Improvements

- Skeleton loaders
- Infinite scroll option
- Favorites / bookmarks
- Unit & integration tests
- Accessibility improvements (ARIA)

## 👤 Author

**Arman Farooqui**  
Frontend / Full-Stack Developer

- 💼 React | JavaScript | Tailwind | Node
- 💻 GitHub: https://github.com/Mrfarooqui038501/country-data
- 🔗 LinkedIn: www.linkedin.com/in/armanfarooqui038501

---

⭐ If you found this project helpful, please consider giving it a star!