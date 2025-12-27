# Login & Registration System

A full-stack simulation of login and signup page with user authentication using PostgreSQL, Express.js, and React.

## Features

- User registration and login
- Password hashing with bcrypt
- Session-based authentication
- Protected dashboard route
- User profile display
- Secure logout

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **bcrypt** - Password hashing
- **express-session** - Session management
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **pg** - PostgreSQL client for Node.js

### Frontend
- **React** - UI library
- **Vite** - Build tool and development server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.x or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** (optional) - [Download](https://git-scm.com/)

### For Arch Linux Users:
```bash
sudo pacman -S nodejs npm postgresql
```

## Installation

### 1. Clone or Download the Project
```bash
git clone <your-repo-url>
cd login-system
```

Or download and extract the ZIP file.

### 2. Set Up PostgreSQL Database

#### Start PostgreSQL Service (Arch Linux)
```bash
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### Create Database and Table
```bash
# Switch to postgres user
sudo -u postgres psql

# Inside PostgreSQL prompt:
CREATE DATABASE logindb;
\c logindb

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  user_name VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  mob_no VARCHAR(15),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# Verify table creation
\dt

# Exit
\q
```

#### Set PostgreSQL Password
```bash
sudo -u postgres psql
ALTER USER postgres WITH PASSWORD 'your_password';
\q
```

### 3. Set Up Backend
```bash
cd backend

# Install dependencies
npm install

# Create .env file
touch .env
```

Edit `.env` file and add:
```
PORT=5000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=logindb
DB_PASSWORD=your_password
DB_PORT=5432
```

**Important:** Replace `your_password` with your actual PostgreSQL password.

### 4. Set Up Frontend
```bash
cd ../frontend

# Install dependencies
npm install
```

## Project Structure
```
login-system/
├── backend/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── routes/
│   │   └── auth.js            # Authentication routes
│   ├── .env                   # Environment variables
│   ├── server.js              # Express server setup
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx      # Login component
    │   │   ├── Signup.jsx     # Signup component
    │   │   └── Dashboard.jsx  # Dashboard component
    │   ├── App.jsx            # Main app component with routing
    │   └── main.jsx           # Entry point
    ├── package.json
    └── vite.config.js
```

## Usage

### Running the Application

#### 1. Start the Backend Server

Open a terminal:
```bash
cd backend
node server.js
```

You should see:
```
✅ Server running on http://localhost:5000
```

**Keep this terminal running!**

#### 2. Start the Frontend Development Server

Open a **new** terminal:
```bash
cd frontend
npm run dev
```

You should see:
```
➜  Local:   http://localhost:5173/
```

**Keep this terminal running too!**

#### 3. Access the Application

Open your browser and go to: **http://localhost:5173**

### Testing the Application

1. **Sign Up**
   - Click "Sign Up Here"
   - Fill in the form (all fields required except mobile)
   - Click "Sign Up"
   - You'll see a success message and be redirected to login

2. **Verify in Database**
```bash
   sudo -u postgres psql -d logindb -c "SELECT id, first_name, last_name, user_name, created_at FROM users;"
```

3. **Login**
   - Enter your username and password
   - Click "Login"
   - You'll be redirected to the dashboard

4. **Dashboard**
   - View your profile information
   - Click "Logout" to end your session

## API Endpoints

### Base URL: `http://localhost:5000/api/auth`

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| POST | `/signup` | Register new user | No |
| POST | `/login` | Login user | No |
| GET | `/user` | Get current user | Yes (session) |
| POST | `/logout` | Logout user | Yes (session) |

### Example Requests

#### Signup
```javascript
POST /api/auth/signup
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "user_name": "johndoe",
  "password": "password123",
  "mob_no": "1234567890"
}
```

#### Login
```javascript
POST /api/auth/login
Content-Type: application/json

{
  "user_name": "johndoe",
  "password": "password123"
}
```

## Troubleshooting

### Backend Issues

**Error: "relation 'users' does not exist"**
- Create the users table using the SQL commands in Installation section

**Error: "password authentication failed"**
- Check PostgreSQL password in .env file

**Error: "EADDRINUSE: address already in use"**
- Port 5000 is in use, change port or kill the process

### Frontend Issues

**Error: "net::ERR_CONNECTION_REFUSED"**
- Ensure backend server is running on port 5000

**Error: "Module not found"**
- Run npm install in frontend directory

### Database Issues

Check PostgreSQL status:
```bash
sudo systemctl status postgresql
sudo systemctl start postgresql
```

## Notes

- Passwords are hashed using bcrypt
- Sessions expire after 24 hours
- CORS configured for localhost:5173
- Never commit .env file to version control

## Author

Created for Internet and Intranet course lab assignment.