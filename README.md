# SmartDini Menu Dashboard

A digital menu and restaurant management system with customer ordering and admin dashboard capabilities.

## Features

- **Digital Menu**: Interactive menu for customers to browse and order food
- **Cart Management**: Add/remove items, adjust quantities
- **Order Processing**: Place orders and track status
- **Payment Methods**: Support for UPI payments
- **Admin Dashboard**: Manage menu items, track orders, and update UPI payment details

## Project Structure

This project consists of two main parts:

1. **Frontend**: Next.js application (in root directory)
2. **Backend**: Express.js API server (in `/server` directory)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd SmartDiniMenuDashboard
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create or verify the `.env` file in the server directory with the following variables:

```
MONGODB_URI=mongodb://localhost:27017/smartdini
PORT=5000
NODE_ENV=development
JWT_SECRET=smartdini_secret_key_change_in_production
```

Start the backend server:

```bash
npm run dev
```

The server will run on http://localhost:5000

### 3. Frontend Setup

In a new terminal, from the project root directory:

```bash
npm install
npm run dev
```

The frontend will run on http://localhost:3000

## Production Deployment

### Build the Frontend

```bash
npm run build
```

This will create an optimized production build in the `.next` directory.

### Start the Production Server

```bash
cd server
NODE_ENV=production npm start
```

The server will serve both the API and the frontend static files.

## Technologies Used

- **Frontend**: Next.js, React, TailwindCSS
- **Backend**: Express.js, MongoDB, Mongoose
- **Authentication**: JWT
- **File Upload**: Multer

## License

This project is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited.
