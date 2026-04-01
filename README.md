# Zorvyn Finance Dashboard UI

A premium, interactive finance dashboard built as a "Professional Enterprise Command Center" for Zorvyn. This project demonstrates advanced frontend proficiency, clean state management, and a high-performance user experience.

## 🚀 Key Features

- **Enterprise Dashboard Overview**: Real-time summary cards for Balance, Income, and Expenses with trend indicators.
- **Dynamic Data Visualization**: 
  - **Balance Trend**: High-precision area chart showing net growth over time.
  - **Spending Breakdown**: Categorical breakdown of expenses using a donuts-style pie chart.
- **Advanced Transactions Management**:
  - Full CRUD operations (Add, Edit, Delete).
  - Multi-parameter filtering (Search, Type, Category).
  - Client-side sorting for all columns.
- **Role-Based UI (RBAC)**:
  - **Viewer**: Read-only access to dashboard and transactions.
  - **Admin**: Full control over transaction management (Add/Edit/Delete).
  - Seamless role switching via the header.
- **Zorvyn Design System**:
  - Custom Vanilla CSS variables for a bespoke enterprise look.
  - Responsive layout with a sticky sidebar and glassmorphism elements.
  - High-performance animations using Framer Motion.
- **Data Persistence**: Automatic syncing with `localStorage`.

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Vanilla CSS (Custom Variable System)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Animations**: Framer Motion
- **State Management**: React Context API

## 📦 Setup Instructions

1. **Clone or Extract** the project directory.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Development Server**:
   ```bash
   npm run dev
   ```
4. **Build for Production**:
   ```bash
   npm run build
   ```

## 🧠 Design Philosophy (Zorvyn Approach)

The UI was designed to reflect Zorvyn's identity as a global financial infrastructure provider:
- **Clarity First**: Crucial financial metrics are presented with immediate visual hierarchy.
- **Premium Feel**: Used a "Deep Slate" and "Azure" palette with subtle glassmorphism to create a professional, high-trust environment.
- **Empowerment**: Role-based controls are intuitive, ensuring that users see exactly what they need based on their permissions.

## 📝 Assignment Requirements Addressed

- [x] Dashboard Overview with Summary Cards
- [x] Time-based Visualization (Balance Trend)
- [x] Categorical Visualization (Spending Breakdown)
- [x] Transactions Table with Search/Filter/Sort
- [x] Basic Role Based UI (Viewer vs Admin)
- [x] Insights Section (Top stats and observations)
- [x] Clean State Management (Context API + Persistence)
- [x] Responsive and Accessible Design (Full Mobile UI)
- [x] **Dark Mode** (Premium Zorvyn Theme)
- [x] **Data Persistence** (LocalStorage Sync)
- [x] **Mock API Integration** (Simulated Cloud Fetch)
- [x] **Animations** (Framer Motion)
- [x] **Export Functionality** (CSV & JSON)
- [x] **Advanced Insights** (Monthly Comparison & Global Filters)
