# College Canteen Order System

A modern, real-time college canteen order management system built with MERN stack (Frontend-only version using localStorage).

## 🚀 Features

- **Role-based Authentication** (Student, Staff, Admin)
- **45 Menu Items** across 7 categories with ratings & reviews
- **Real-time Order Tracking** with estimated time
- **Payment Options** (Cash, UPI, Card, Wallet)
- **Shopping Cart** with quantity management
- **Modern UI** with vibrant gradients and animations
- **Responsive Design** for all devices
- **Data Persistence** using localStorage

## 📸 Screenshots

- Beautiful gradient UI with glassmorphism effects
- Category-wise menu browsing (Breakfast, Lunch, Snacks, etc.)
- Real-time order status tracking
- Staff order management dashboard
- Admin analytics and reports

## 🛠️ Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS
- React Router
- React Context API
- React Hot Toast
- Lucide React Icons

**Backend (Optional):**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Socket.IO

## 🏃 Quick Start

### Frontend Only (No Backend Required)

```bash
cd frontend
npm install
npm run dev
```

Open: http://localhost:5173

### With Backend (Optional)

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

## 👥 User Roles

### Student
- Browse menu (45 items, all under ₹200)
- Add items to cart
- Place orders with payment options
- Track order status in real-time
- View order history

### Staff
- View all orders
- Update order status (pending → preparing → ready → completed)
- Monitor dashboard

### Admin
- Manage menu items (Add/Edit/Delete)
- View all users
- Analytics and reports
- Revenue tracking

## 📦 Project Structure

```
college/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   └── layout/
│   │   ├── pages/
│   │   ├── context/
│   │   └── utils/
│   └── package.json
│
└── backend/
    ├── config/
    ├── controllers/
    ├── models/
    ├── routes/
    └── server.js
```

## 🍽️ Menu Categories

- **Breakfast** (6 items): ₹25-₹50
- **Main Course** (7 items): ₹60-₹90
- **Snacks** (7 items): ₹15-₹50
- **Rice & Noodles** (4 items): ₹60-₹75
- **Beverages** (6 items): ₹15-₹40
- **Desserts** (5 items): ₹30-₹40
- **Breads** (4 items): ₹15-₹30
- **Non-Veg** (6 items): ₹50-₹140

## 💳 Payment Methods

- Cash on Pickup
- UPI Payment
- Card Payment
- Digital Wallet

## 🎨 UI Features

- Vibrant orange/amber gradient theme
- Glassmorphism effects
- Animated components
- Category tabs with icons
- Real-time progress tracker
- Toast notifications
- Loading states
- Empty states

## 📱 Responsive Design

Works perfectly on:
- Desktop (1920px+)
- Laptop (1366px+)
- Tablet (768px+)
- Mobile (375px+)

## 🔧 Configuration

All data is stored in browser's localStorage:
- Users and authentication
- Menu items (45 items with images)
- Orders
- Cart items

To reset data: Open DevTools (F12) → Console → Run `localStorage.clear()`

## 📝 License

MIT

## 👨‍💻 Author

Shisir - 2024

## 🙏 Acknowledgments

- Images from Unsplash
- Icons from Lucide React
- UI inspiration from modern food delivery apps
