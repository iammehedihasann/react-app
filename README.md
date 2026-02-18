# 📊 Charts Dashboard (React + Chart.js)

A modern and scalable charts dashboard built with **React**, **Tailwind CSS**, and **Chart.js**.  
This project demonstrates how to render a **static chart** and dynamically switch between multiple chart types (Bar, Line, Pie, Doughnut, Radar, PolarArea, Scatter, Bubble) using a **chart selector**.

---

## 🚀 Features

- ✅ **Static Chart** (Always visible overview chart)
- ✅ **Dynamic Chart Switcher**
  - Bar Chart
  - Line Chart
  - Pie Chart
  - Doughnut Chart
  - Radar Chart
  - Polar Area Chart
  - Scatter Chart (X-Y format)
  - Bubble Chart (X-Y-R format)
- ✅ Clean and scalable architecture using:
  - `chartMap` (Chart Registry Pattern)
  - `dataMap` (Chart-wise dataset handling)
  - `optionsMap` (Chart-wise config handling)
- ✅ Responsive UI layout with Tailwind CSS
- ✅ Production-friendly component structure

---

## 🧠 Key Concept Implemented

This project follows the **Chart Registry + Dynamic Rendering** approach.

### ✔ Chart Registry Pattern
Instead of writing multiple `if/else` conditions, charts are mapped into a registry:

```js
const chartMap = {
  bar: Bar,
  line: Line,
  pie: Pie,
  doughnut: Doughnut,
  radar: Radar,
  polarArea: PolarArea,
  scatter: Scatter,
  bubble: Bubble,
}; 
```
## ⚙️ Tech Stack

Frontend: React

Styling: Tailwind CSS

Charts: Chart.js + react-chartjs-2

State Management: React useState

Performance Optimization: React UseMemo



## 📦 Installation

Clone the repository and install dependencies: 
``` git clone <https://github.com/iammehedihasann/learning>
cd charts-dashboard
npm install
npm run dev
```
## 🔧 Dependencies
``` 
npm i chart.js react-chartjs-2
```

## 📌 Bubble & Scatter Notes (Important)

Bubble and Scatter charts require different dataset formats: 
### Scatter Data Format: 

``` 

data: [{ x: 5, y: 10 }, { x: 10, y: 7 }]
```
### Bubble Data Format: 
``` 
data: [{ x: 5, y: 10, r: 8 }, { x: 10, y: 7, r: 12 }]
```

### Also, they require linear scales in options:
``` 
scales: {
  x: { type: "linear", position: "bottom" },
  y: { type: "linear" }
}
```
## 🗂 Project Structure (Suggested)
``` 
charts-dashboard/
│── src/
│   ├── components/
│   │   ├── ChartsDashboard.jsx
│   │   ├── StaticChart.jsx
│   │   ├── DynamicChart.jsx
│   ├── App.jsx
│   ├── main.jsx
│── package.json
│── README.md
```

# 🌍 Future Improvements

🔄 Fetch chart data from a backend API (Node/Express)

📌 Add filtering by date range

📈 Add export feature (PNG/PDF)

📑 Add multiple datasets + legend controls

⚡ Add caching and loading skeletons for API-based charts 


## 👨‍💻 Author

Mehedi Hasan
Web Developer | React | MERN | UI Engineering

🌐 Portfolio: https://mehedihasanx.netlify.app/

💻 GitHub: https://github.com/iammehedihasann