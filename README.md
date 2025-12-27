# Table Booking System - Full Stack Application

A complete table booking and restaurant management system with React frontend and Node.js/Express backend connected to MongoDB.

## 🚀 Features

### Frontend (React)
- **User Authentication**: Sign up, sign in with JWT tokens
- **Table Booking**: Real-time table availability and booking
- **Menu Management**: Browse menu items by category
- **Order System**: Add items to cart and place orders
- **Dashboard**: View order history and booking status
- **Responsive Design**: Mobile-friendly interface

### Backend (Node.js/Express)
- **RESTful API**: Complete CRUD operations
- **Authentication**: JWT-based user authentication
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Input validation and error handling
- **Security**: Password hashing, CORS, middleware

## 🛠 Tech Stack

### Frontend
- React 19.2.0
- React Router DOM
- React Bootstrap
- Axios for API calls
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Express Validator

## 📁 Project Structure

```
TablebookingProject-backend/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── Api.js         # API configuration
│   │   └── App.js         # Main app component
│   └── package.json
├── backend/               # Node.js Backend
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── models/        # Database models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   └── server.js      # Main server file
│   ├── package.json
│   └── seed.js           # Database seeder
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd TablebookingProject-backend
```

### 2. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd client
npm install
```

### 3. Set Up Environment Variables

#### Backend
```bash
cd backend
copy env.example .env
```

Edit `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tablebooking
JWT_SECRET=your-super-secret-jwt-key
CLIENT_URL=http://localhost:3000
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
```

### 5. Seed the Database
```bash
cd backend
npm run seed
```

This will create:
- Admin user: `admin@newble.com` / `admin123`
- Sample customer: `john@example.com` / `customer123`
- Sample tables and menu items

### 6. Start the Application

#### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

#### Start Frontend (Terminal 2)
```bash
cd client
npm start
```
Frontend will run on `http://localhost:3000`

## 📋 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/auth/profile` - Get user profile (Protected)

### Tables
- `GET /api/tables` - Get all tables
- `GET /api/tables/available` - Get available tables
- `GET /api/tables/:id` - Get table by ID

### Bookings
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings/my-bookings` - Get user bookings (Protected)
- `GET /api/bookings/:id` - Get booking by ID (Protected)

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu/categories` - Get menu categories
- `GET /api/menu/search` - Search menu items

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders/my-orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd client
npm start    # React development server
```

### Database Management
```bash
# Seed database
cd backend
npm run seed

# Clear database (if needed)
# Connect to MongoDB and drop the database
```

## 🗄 Database Models

### User
- Personal information and authentication
- Role-based access (customer/admin)

### Table
- Restaurant table details
- Availability and capacity

### Booking
- User and table references
- Date, time, and duration
- Status tracking

### MenuItem
- Item details and pricing
- Category and dietary information
- Availability status

### Order
- User and booking references
- Order items with quantities
- Financial calculations

## 🔐 Authentication Flow

1. User registers/logs in
2. JWT token stored in localStorage
3. Token sent with API requests
4. Backend validates token for protected routes

## 🎯 Usage Flow

1. **Sign Up/Login**: Create account or login
2. **Book Table**: Select date, time, and table
3. **Browse Menu**: View available menu items
4. **Add to Cart**: Select items and quantities
5. **Place Order**: Complete the order
6. **View Dashboard**: Check order history

## 🚨 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`

2. **CORS Issues**
   - Backend is configured for `http://localhost:3000`
   - Check CORS settings in `server.js`

3. **Authentication Issues**
   - Check JWT_SECRET in `.env`
   - Verify token in localStorage

4. **Port Conflicts**
   - Backend: Change PORT in `.env`
   - Frontend: Change port in `package.json`

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tablebooking
JWT_SECRET=your-super-secret-jwt-key
CLIENT_URL=http://localhost:3000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check console logs for errors
4. Verify database connection

---

**Happy Coding! 🎉**
