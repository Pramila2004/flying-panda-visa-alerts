# 🐼 The Flying Panda – Visa Slot Alerts Tool

A mini full-stack internal tool built for **The Flying Panda** to track visa slot alerts across different countries and visa types.

This project demonstrates clean API design, frontend–backend integration, and realistic product thinking.

---

## 🚀 Tech Stack

### Frontend
- React (Vite)
- JavaScript
- Fetch API
- Plain CSS

### Backend
- Node.js
- Express.js
- ES Modules (`import / export`)
- In-memory data storage

---

## 📦 Features

### Backend
- REST APIs to manage visa slot alerts
- CRUD operations:
  - `GET /alerts`
  - `POST /alerts`
  - `PUT /alerts/:id`
  - `DELETE /alerts/:id`
- Query filtering by:
  - `country`
  - `status`
- Custom logger middleware
- Proper HTTP status codes
- Centralized error handling

### Frontend
- Form to create visa alerts
- Table view of all alerts
- Update alert status (Booked / Expired)
- Delete alerts
- Fully connected to backend APIs

---

## 🧱 Data Model

Each alert contains:

{
  "id": "uuid",
  "country": "string",
  "city": "string",
  "visaType": "Tourist | Business | Student",
  "status": "Active | Booked | Expired",
  "createdAt": "ISO timestamp"
}

Setup Instructions

1️⃣ Clone the repository
git clone https://github.com/Pramila2004/flying-panda-visa-alerts.git
cd flying-panda-visa-alerts
Backend Setup
cd backend
npm install
npm start


Backend will run on:

http://localhost:3000

3️⃣ Frontend Setup

Open a new terminal:

cd frontend
npm install
npm run dev


Frontend will run on:

http://localhost:5173
