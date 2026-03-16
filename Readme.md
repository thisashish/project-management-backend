# Project Management Tool - Backend API

Node.js/Express backend for the Project Management Tool with MongoDB database, JWT authentication, and RESTful APIs.

## 📋 Features

-  **JWT Authentication** - Secure login/register with JWT tokens
-  **Password Hashing** - bcrypt for password encryption
-  **CRUD Operations** - Complete CRUD for projects and tasks
-  **Pagination** - Server-side pagination for projects
-  **Search** - Search projects by title
-  **Task Filtering** - Filter tasks by status
-  **TypeScript** - Full type safety
-  **MongoDB** - NoSQL database with Mongoose ODM
-  **Seed Script** - Pre-populate database with test data

##  Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Encryption**: bcryptjs
- **Language**: TypeScript
- **Development**: nodemon, ts-node

##  Folder Structure

backend/
├── src/
│ ├── controllers/
│ │ ├── authController.ts # Authentication logic
│ │ ├── projectController.ts # Project CRUD operations
│ │ └── taskController.ts # Task CRUD operations
│ ├── models/
│ │ ├── User.ts # User schema
│ │ ├── Project.ts # Project schema
│ │ └── Task.ts # Task schema
│ ├── routes/
│ │ ├── authRoutes.ts # Authentication routes
│ │ ├── projectRoutes.ts # Project routes
│ │ └── taskRoutes.ts # Task routes
│ ├── middleware/
│ │ └── auth.ts # JWT verification middleware
│ ├── scripts/
│ │ └── seed.ts # Database seeding script
│ └── server.ts # Entry point
├── .env # Environment variables
├── package.json # Dependencies
├── tsconfig.json # TypeScript configuration
└── README.md # This file

text

## 🚀 Installation

### Prerequisites
- Node.js (v24.11.1)
- npm 
- MongoDB Atlas account 

### Steps

1. **Navigate to backend directory**
   ```bash
   cd backend
Install dependencies

bash
npm install
Create .env file

bash
touch .env
Add environment variables

env
PORT=5000
MONGODB_URI=mongodb atlas url
JWT_SECRET=sfsdf
JWT_EXPIRE=7d

Running the Server
Development Mode
bash
npm run dev
