# Student Management System

A complete, internship-level Student Management System built using the MVC architecture.

## 🚀 Features

- **CRUD Operations**: Create, Read, Update, Delete students.
- **Advanced Search & Filtering**: Search by name, ID, or email. Filter by department, status, and year. Sort lists.
- **Professional Dashboard**: View statistics, total students, active/inactive counts, and recent admissions.
- **Material Design UI**: Modern and clean interface using Bootstrap 5, custom CSS variables, material shadows, and hover animations.
- **Validation**: Client-side (Bootstrap) and Server-side (Mongoose) validations.
- **Responsive Design**: Mobile, tablet, and desktop friendly.

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Frontend**: EJS (Embedded JavaScript templates), HTML5, CSS3, Bootstrap 5, Bootstrap Icons

## 📁 Folder Structure

```
Student-Management-System/
├── config/
│   └── database.js
├── controllers/
│   └── studentController.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── views/
│   ├── index.ejs
│   ├── students.ejs
│   ├── addStudent.ejs
│   ├── editStudent.ejs
│   ├── viewStudent.ejs
│   ├── layout.ejs
│   └── partials/
│       ├── navbar.ejs
│       └── footer.ejs
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── app.js
├── .env
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

1. **Clone or Extract the Project**

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **MongoDB Setup**
   Ensure you have MongoDB installed and running locally, or modify the `MONGODB_URI` in the `.env` file to use a cloud database like MongoDB Atlas.

4. **Environment Variables**
   The `.env` file is already created:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/student_management
   ```

5. **Run the Application**
   ```bash
   npm run dev
   # or
   npm start
   ```

6. **View in Browser**
   Open [http://localhost:5000](http://localhost:5000)

## 📸 Screenshots
*(Add screenshots here)*
- Dashboard
- Students List
- Add/Edit Student Form
- View Student Details

## 🚀 Future Improvements
- Implement User Authentication (Admin/Staff Login).
- Export student data to CSV/PDF.
- Add chart visualizations on the dashboard.
- Add bulk import functionality via Excel files.
