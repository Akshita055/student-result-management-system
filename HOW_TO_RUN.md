# 🚀 Student Result Management System

## How to Run This Project

### Prerequisites
- Node.js installed on your system
- npm (comes with Node.js)

### Step-by-Step Instructions

1. **Install Dependencies** (if not already done)
   ```bash
   npm install
   ```

2. **Start the JSON Server** (Backend API)
   Open a terminal and run:
   ```bash
   npm run server
   ```
   This will start the backend on `http://localhost:3001`

3. **Start the React App** (Frontend)
   Open a **NEW terminal** (keep the server running) and run:
   ```bash
   npm start
   ```
   This will start the app on `http://localhost:3000`

### Important Notes
- **Both terminals must be running** at the same time
- The JSON server (port 3001) must start BEFORE the React app
- The browser should automatically open to `http://localhost:3000`

### Features
✅ View all students (alphabetically sorted)
✅ Add new students
✅ Edit student records
✅ Delete students
✅ View detailed student information
✅ Beautiful modern UI with animations
✅ Responsive design for all devices

### Troubleshooting
- If port 3000 is busy, the app will ask to run on another port
- Make sure both terminals stay open while using the app
- Click "Load Students" button to fetch data from the server
