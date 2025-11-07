# Telecom Dunning & Curing Services - Frontend

A modern React frontend for the Telecom Dunning and Curing Services microservices backend.

## Features

- 🔐 Authentication (Login/Register)
- 👥 Customer Management
- 📦 Plan Management
- 📋 Dunning Rules Management
- 📊 Events Tracking
- 🔧 Curing Actions
- 💳 Payment Management
- 📱 Responsive Design

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API Gateway running on `http://localhost:1234`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

1. Start the development server:
```bash
npm start
```

2. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/        # React components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Customers.jsx
│   │   ├── Plans.jsx
│   │   ├── DunningRules.jsx
│   │   ├── Events.jsx
│   │   ├── Curing.jsx
│   │   ├── Payments.jsx
│   │   └── Layout.jsx
│   ├── services/          # API service layer
│   │   ├── authService.js
│   │   ├── customerService.js
│   │   ├── planService.js
│   │   ├── dunningService.js
│   │   ├── paymentService.js
│   │   └── notificationService.js
│   ├── config/
│   │   └── api.js         # Axios configuration
│   ├── App.js             # Main app component with routing
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## API Configuration

The frontend connects to the API Gateway at `http://localhost:1234`. To change this, update the `API_BASE_URL` in `src/config/api.js`.

## Authentication

- JWT tokens are stored in localStorage
- Tokens are automatically included in API requests via axios interceptors
- Protected routes redirect to login if not authenticated

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

## Technologies Used

- React 18
- React Router DOM 6
- Axios
- CSS3

