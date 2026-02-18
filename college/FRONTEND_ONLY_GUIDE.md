# Frontend-Only Setup Guide

## ✅ No Backend Required!

This application now works completely in the browser using localStorage. No MongoDB or backend server needed!

## 🚀 Quick Start

### Step 1: Navigate to Frontend
```bash
cd frontend
```

### Step 2: Install Dependencies (First Time Only)
```bash
npm install
```

### Step 3: Start the Application
```bash
npm run dev
```

### Step 4: Open Browser
Go to: **http://localhost:5173**

## 🎯 How It Works

- **Authentication**: Stored in localStorage
- **Menu Items**: 38 pre-loaded items in localStorage
- **Orders**: Saved in localStorage
- **Users**: Saved in localStorage

## 📝 Test Accounts

### Create Your Own Account:
1. Go to http://localhost:5173/register
2. Fill in the form:
   - Name: Your Name
   - Email: your@email.com
   - Password: 123456
   - Role: Select (Student/Staff/Admin)
3. Click "Sign Up"

### Quick Test Accounts:
You can create multiple accounts with different roles:

**Student Account:**
- Email: student@test.com
- Password: 123456
- Role: Student

**Staff Account:**
- Email: staff@test.com
- Password: 123456
- Role: Staff

**Admin Account:**
- Email: admin@test.com
- Password: 123456
- Role: Admin

## 🍽️ Features Available

### Student Features:
- ✅ Browse 38 menu items (7 categories)
- ✅ Search and filter menu
- ✅ Add items to cart
- ✅ Place orders
- ✅ Track order status
- ✅ View order history
- ✅ Dashboard with statistics

### Staff Features:
- ✅ View all orders
- ✅ Update order status (pending → preparing → ready → completed)
- ✅ Order management dashboard
- ✅ Statistics overview

### Admin Features:
- ✅ Full menu management (Add/Edit/Delete items)
- ✅ View all users
- ✅ Analytics and reports
- ✅ Revenue tracking
- ✅ Order statistics

## 📊 Pre-loaded Menu (38 Items)

All items are under ₹200:

- **Breakfast** (6 items): ₹25-₹50
- **Main Course** (7 items): ₹60-₹90
- **Snacks** (7 items): ₹15-₹50
- **Rice & Noodles** (4 items): ₹60-₹75
- **Beverages** (6 items): ₹15-₹40
- **Desserts** (5 items): ₹30-₹40
- **Breads** (4 items): ₹15-₹30

Each item includes:
- Name, Price, Category
- Description
- Rating (⭐ 4.0-4.8)
- Review count

## 🔄 Data Persistence

All data is stored in browser's localStorage:
- `users` - All registered users
- `user` - Currently logged in user
- `menuItems` - All menu items
- `orders` - All orders

## 🧹 Reset Data

To clear all data and start fresh:

1. Open browser DevTools (F12)
2. Go to Console tab
3. Run:
```javascript
localStorage.clear()
```
4. Refresh the page

## 🎨 UI Features

- Modern gradient design
- Responsive layout
- Card-based interface
- Real-time cart updates
- Toast notifications
- Loading states
- Empty states
- Status badges with colors

## 📱 Responsive Design

Works perfectly on:
- Desktop (1920px+)
- Laptop (1366px+)
- Tablet (768px+)
- Mobile (375px+)

## 🔧 Troubleshooting

### Issue: Page is blank
**Solution:** Check browser console (F12) for errors

### Issue: Can't register
**Solution:** Make sure password is at least 6 characters

### Issue: Lost data after refresh
**Solution:** Data is stored in localStorage. Don't clear browser data.

### Issue: Menu items not showing
**Solution:** The app auto-initializes menu on first load. Try refreshing.

## 💡 Tips

1. **Multiple Users**: Open in incognito/private windows to test different roles simultaneously
2. **Test Orders**: Create student account → place order → switch to staff account → update status
3. **Admin Panel**: Create admin account to manage menu and view analytics
4. **Data Persists**: Your data stays even after closing browser (until you clear localStorage)

## 🎯 Complete User Flow

### Student Flow:
1. Register as Student
2. Browse Menu
3. Add items to cart
4. Place order
5. Track order status

### Staff Flow:
1. Register as Staff
2. View incoming orders
3. Update order status
4. Monitor dashboard

### Admin Flow:
1. Register as Admin
2. Add/Edit menu items
3. View all users
4. Check reports and analytics

## ✨ No Installation Required

Just:
```bash
cd frontend
npm install
npm run dev
```

That's it! No MongoDB, no backend server, no complex setup!

Enjoy your College Canteen System! 🎉
