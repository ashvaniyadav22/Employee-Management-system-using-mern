# Employee Management System (MERN Stack)

![Employee Management Hero](employee_management_hero.png)

A modern, full-stack Employee Management System built with the MERN stack (MongoDB, Express, React, Node.js). This application features a premium dark-themed UI with glassmorphism effects, allowing for efficient management of employee records.

## ✨ Features

- **Full CRUD Operations**: Create, Read, Update, and Delete employee records.
- **Modern Dashboard**: Real-time statistics and overview of employee distribution.
- **Advanced Filtering**: Search and filter employees by department or status.
- **Responsive Design**: Fully optimized for various screen sizes.
- **Premium UI**: Dark mode, glassmorphism, and smooth transitions using Vanilla CSS.
- **Input Validation**: Robust form validation on both client and server sides.

## 🚀 Tech Stack

- **Frontend**: React, Vite, Vanilla CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB (Mongoose)
- **Styling**: Modern CSS Design System (Custom Properties, Flexbox, Grid)
- **Icons**: React Icons
- **Notifications**: React Hot Toast

## 🛠️ Installation & Setup

### Prerequisites

- Node.js installed
- MongoDB installed and running locally

### 1. Clone the repository
```bash
git clone https://github.com/ashvaniyadav22/Employee-Management-system-using-mern.git
cd employee-management-system
```

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Create a `.env` file in the `backend` folder:
   ```env
   MONGO_URI=mongodb://localhost:27017/employeedb
   PORT=5000
   ```
4. Start the backend server:
   ```bash
   npm start
   ```

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📖 API Documentation

The backend provides the following endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees |
| POST | `/api/employees` | Add a new employee |
| PUT | `/api/employees/:id` | Update employee details |
| DELETE | `/api/employees/:id` | Remove an employee |

## 📸 Screenshots

*(Add more screenshots here as you develop!)*

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

## 📄 License

This project is licensed under the ISC License.
