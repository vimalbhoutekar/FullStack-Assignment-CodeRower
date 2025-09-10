# CodeRower Full-Stack Assignment

This is a full-stack application built for the CodeRower Software Developer Trainee assignment. The application consists of a Node.js Express backend with MongoDB integration and a React frontend.

## Project Structure

```
├── backend/                 # Node.js Express API server
│   ├── package.json        # Backend dependencies
│   ├── server.js           # Main server file
│   └── .env               # Environment variables
├── frontend/               # React application
│   ├── public/            # Static files
│   ├── src/               # React source code
│   │   ├── components/    # React components
│   │   ├── App.js        # Main App component
│   │   ├── index.js      # React entry point
│   │   └── index.css     # Global styles
│   └── package.json      # Frontend dependencies
└── README.md             # This file
```

## Features

### Backend API Endpoints

1. **GET /api/configurations/{id}**
   - Fetches configuration data as a 2D array
   - Example: `GET http://localhost:8080/api/configurations/qwertyuiop`
   - Returns: `[["sym1","sym2","sym3"], ["sym4","sym6","sym8"], ["sym5","sym1","sym0"]]`

2. **PUT /api/configurations/{id}**
   - Updates the remark for a configuration
   - Body: `{ "remark": "I am done with task" }`
   - Returns: `{ "message": "success" }`

### Frontend Features

1. **Fetch Configuration Page**
   - Input field for configuration ID
   - Submit button to fetch data
   - Displays the 2D array in a formatted view

2. **Update Remark Page**
   - Input field for configuration ID
   - Text area for remark input
   - Submit button to update the remark

## Technology Stack

- **Backend**: Node.js, Express.js, MongoDB
- **Frontend**: React.js, React Router
- **Database**: MongoDB Atlas

## Installation and Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Internet connection (for MongoDB Atlas)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

The backend server will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

The frontend will start on `http://localhost:3000` and automatically proxy API requests to the backend.

## Database Configuration

The application is configured to connect to the provided MongoDB Atlas database:
```
mongodb+srv://development:X3TcC8tKnI5JINuR@betalive.9sakb.gcp.mongodb.net/database
```

The application uses a collection named `configurations` to store configuration data and remarks.

## API Testing

You can test the API endpoints using tools like Postman or curl:

### Test GET endpoint:
```bash
curl http://localhost:8080/api/configurations/qwertyuiop
```

### Test PUT endpoint:
```bash
curl -X PUT http://localhost:8080/api/configurations/qwertyuiop \
  -H "Content-Type: application/json" \
  -d '{"remark": "I am done with task"}'
```

## Usage

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Use the navigation to switch between pages:
   - **Fetch Configuration**: Enter a configuration ID and click Submit to fetch data
   - **Update Remark**: Enter a configuration ID and remark, then click Submit to update

## Development Notes

- The frontend uses React Router for navigation between pages
- The application includes error handling and loading states
- CORS is enabled for cross-origin requests
- The frontend proxies API requests to the backend during development

## Author

**Vimal Bhoutekar**
- Backend: Node.js Express
- Frontend: React.js

## Submission

This project fulfills the requirements for the CodeRower Full-Stack Developer Trainee assignment, implementing RESTful API endpoints and a responsive frontend interface.
