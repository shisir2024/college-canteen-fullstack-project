# Registration Fix & Troubleshooting Guide

## ✅ Fixed Issues:
1. Added CORS configuration
2. Added input validation
3. Added better error handling
4. Added error logging

## 🚀 How to Start the Application

### Step 1: Start MongoDB
Make sure MongoDB is running on your system:

**Windows:**
```bash
# Open Command Prompt as Administrator
net start MongoDB
```

**Or start MongoDB manually:**
```bash
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath="C:\data\db"
```

### Step 2: Start Backend Server
```bash
# Navigate to backend folder
cd backend

# Install dependencies (first time only)
npm install

# Start the server
npm run dev
```

**You should see:**
```
✅ Server running on port 5000
✅ Frontend URL: http://localhost:5173
MongoDB Connected
```

### Step 3: Start Frontend
Open a NEW terminal:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (first time only)
npm install

# Start the development server
npm run dev
```

**You should see:**
```
VITE ready in XXX ms
➜  Local:   http://localhost:5173/
```

### Step 4: Test Registration
1. Open browser: http://localhost:5173
2. Click "Sign up"
3. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: 123456 (minimum 6 characters)
   - Role: Student
4. Click "Sign Up"

## 🔍 Common Issues & Solutions

### Issue 1: "Registration failed" or Network Error
**Cause:** Backend server not running

**Solution:**
- Check if backend is running on port 5000
- Open http://localhost:5000/api/menu in browser
- If it doesn't load, restart backend server

### Issue 2: "User already exists"
**Cause:** Email already registered

**Solution:**
- Use a different email
- Or clear the database:
```bash
# In MongoDB shell
use college_canteen
db.users.deleteMany({})
```

### Issue 3: MongoDB Connection Error
**Cause:** MongoDB not running

**Solution:**
- Start MongoDB service
- Check MongoDB URI in `backend/.env`:
```
MONGODB_URI=mongodb://localhost:27017/college_canteen
```

### Issue 4: CORS Error
**Cause:** Frontend and backend on different ports

**Solution:**
- Make sure frontend is on http://localhost:5173
- Make sure backend is on http://localhost:5000
- Already fixed in the code!

### Issue 5: Password too short
**Cause:** Password less than 6 characters

**Solution:**
- Use password with at least 6 characters

## 🧪 Test the Fix

### Test 1: Check Backend
```bash
# Test registration endpoint
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test\",\"email\":\"test@test.com\",\"password\":\"123456\",\"role\":\"student\"}"
```

### Test 2: Check Frontend Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Try to register
4. Check for error messages

### Test 3: Check Network Tab
1. Open browser DevTools (F12)
2. Go to Network tab
3. Try to register
4. Look for the POST request to `/api/auth/register`
5. Check the response

## 📝 Validation Rules

- **Name:** Required
- **Email:** Required, must be valid email format
- **Password:** Required, minimum 6 characters
- **Role:** Required (student/staff/admin)

## 🎯 Quick Fix Commands

If nothing works, try this complete reset:

```bash
# Stop all servers (Ctrl+C)

# Backend
cd backend
rm -rf node_modules
npm install
npm run dev

# Frontend (new terminal)
cd frontend
rm -rf node_modules
npm install
npm run dev
```

## 📞 Still Having Issues?

Check the console logs:
1. **Backend Console:** Shows server errors
2. **Browser Console (F12):** Shows frontend errors
3. **Network Tab (F12):** Shows API request/response

Look for error messages and check:
- Is MongoDB running?
- Is backend on port 5000?
- Is frontend on port 5173?
- Are there any red errors in console?
