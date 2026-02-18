# College Canteen Order System (Frontend Only)

A modern college canteen order management system built with React. **No backend or database required!** All data is stored in browser's localStorage.

## ✨ Features

- 🔐 Role-based authentication (Student, Staff, Admin)
- 🍽️ Browse 38 pre-loaded menu items across 7 categories
- 🛒 Shopping cart functionality
- 📍 Order tracking with status updates
- 👨🍳 Staff order management
- 👨💼 Admin dashboard with analytics
- 💾 All data persists in localStorage
- 📱 Fully responsive design

## 🚀 Quick Start

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (first time only)
npm install

# Start the application
npm run dev
```

Open browser: **http://localhost:5173**

That's it! No backend setup needed!

## 🎯 How to Use

### 1. Register an Account
- Go to http://localhost:5173/register
- Choose role: Student, Staff, or Admin
- Create account

### 2. Student Features
- Browse menu (38 items, all under ₹200)
- Add items to cart
- Place orders
- Track order status
- View order history

### 3. Staff Features
- View all orders
- Update order status
- Monitor dashboard

### 4. Admin Features
- Manage menu items (Add/Edit/Delete)
- View all users
- Analytics and reports

## 🍽️ Menu Items

38 pre-loaded items across 7 categories:
- Breakfast (6 items)
- Main Course (7 items)
- Snacks (7 items)
- Rice & Noodles (4 items)
- Beverages (6 items)
- Desserts (5 items)
- Breads (4 items)

All items under ₹200 with ratings and reviews!

## 💾 Data Storage

All data is stored in browser's localStorage:
- Users and authentication
- Menu items
- Orders
- Cart items

**Data persists** even after closing the browser!

## 🧹 Reset Data

To clear all data:
1. Open DevTools (F12)
2. Console tab
3. Run: `localStorage.clear()`
4. Refresh page

## 🎨 Tech Stack

- React 18 + Vite
- Tailwind CSS
- React Router
- React Context API
- React Hot Toast
- Lucide React Icons
- localStorage for data persistence

## 📱 Responsive Design

Works on all devices:
- Desktop
- Laptop
- Tablet
- Mobile

## 💡 Tips

- Open multiple browser windows to test different roles
- Data persists across sessions
- No internet connection required after initial load

## License

MIT
