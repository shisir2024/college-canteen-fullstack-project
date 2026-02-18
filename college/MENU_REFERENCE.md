# Menu Items Reference

## 📍 Where Menu Items Are Added

### Location: `backend/seedMenu.js`

This file contains all the menu items that will be added to your database.

## 🍽️ Complete Menu List (38 Items)

### Breakfast (6 items)
- Idli Sambar - ₹30 ⭐4.5 (120 reviews)
- Masala Dosa - ₹50 ⭐4.7 (200 reviews)
- Poha - ₹25 ⭐4.2 (85 reviews)
- Upma - ₹30 ⭐4.0 (65 reviews)
- Vada Sambar - ₹35 ⭐4.4 (95 reviews)
- Aloo Paratha - ₹40 ⭐4.6 (110 reviews)

### Main Course (7 items)
- Veg Thali - ₹80 ⭐4.8 (250 reviews)
- Paneer Butter Masala - ₹90 ⭐4.7 (180 reviews)
- Dal Tadka - ₹60 ⭐4.5 (140 reviews)
- Chole Bhature - ₹70 ⭐4.6 (160 reviews)
- Rajma Rice - ₹65 ⭐4.4 (130 reviews)
- Veg Biryani - ₹85 ⭐4.7 (190 reviews)
- Palak Paneer - ₹85 ⭐4.5 (145 reviews)

### Snacks (7 items)
- Samosa - ₹15 ⭐4.6 (300 reviews)
- Veg Sandwich - ₹35 ⭐4.3 (175 reviews)
- Pav Bhaji - ₹50 ⭐4.7 (220 reviews)
- Vada Pav - ₹20 ⭐4.5 (280 reviews)
- Pakora - ₹30 ⭐4.2 (150 reviews)
- Spring Roll - ₹40 ⭐4.4 (125 reviews)
- Bread Pakora - ₹25 ⭐4.3 (100 reviews)

### Rice & Noodles (4 items)
- Veg Fried Rice - ₹70 ⭐4.5 (200 reviews)
- Hakka Noodles - ₹70 ⭐4.6 (210 reviews)
- Schezwan Rice - ₹75 ⭐4.4 (165 reviews)
- Veg Pulao - ₹60 ⭐4.3 (140 reviews)

### Beverages (6 items)
- Masala Chai - ₹15 ⭐4.7 (350 reviews)
- Coffee - ₹20 ⭐4.5 (280 reviews)
- Cold Coffee - ₹40 ⭐4.6 (240 reviews)
- Lassi - ₹30 ⭐4.4 (190 reviews)
- Lemon Soda - ₹25 ⭐4.2 (160 reviews)
- Buttermilk - ₹20 ⭐4.3 (145 reviews)

### Desserts (5 items)
- Gulab Jamun - ₹30 ⭐4.8 (270 reviews)
- Jalebi - ₹35 ⭐4.6 (200 reviews)
- Rasgulla - ₹30 ⭐4.5 (180 reviews)
- Ice Cream - ₹40 ⭐4.7 (310 reviews)
- Kheer - ₹35 ⭐4.4 (155 reviews)

### Breads (4 items)
- Roti (2 pcs) - ₹15 ⭐4.3 (200 reviews)
- Naan - ₹20 ⭐4.5 (180 reviews)
- Butter Naan - ₹25 ⭐4.6 (190 reviews)
- Garlic Naan - ₹30 ⭐4.7 (175 reviews)

## 💰 Price Range
- Minimum: ₹15 (Samosa, Masala Chai, Roti)
- Maximum: ₹90 (Paneer Butter Masala)
- All items are under ₹200 ✅

## 🎯 How to Add Items to Database

### Step 1: Navigate to backend folder
```bash
cd backend
```

### Step 2: Install dependencies (if not done)
```bash
npm install
```

### Step 3: Run the seed script
```bash
npm run seed
```

This will:
1. Connect to MongoDB
2. Clear existing menu items
3. Add all 38 new items
4. Show a summary by category

## ✏️ How to Modify Menu Items

### To Add More Items:
Edit `backend/seedMenu.js` and add items to the `menuItems` array:

```javascript
{
  name: 'Item Name',
  price: 50,
  category: 'Category Name',
  availability: true,
  description: 'Item description',
  rating: 4.5,
  reviews: 100
}
```

### To Change Existing Items:
Find the item in `backend/seedMenu.js` and modify its properties.

### After Making Changes:
Run the seed script again:
```bash
npm run seed
```

## 📊 Features Included

✅ 7 Categories
✅ 38 Food Items
✅ All items under ₹200
✅ Rating system (0-5 stars)
✅ Review counts
✅ Detailed descriptions
✅ Availability status

## 🔄 Database Model

The MenuItem model includes:
- name (String)
- price (Number)
- category (String)
- availability (Boolean)
- description (String)
- rating (Number) - NEW
- reviews (Number) - NEW

Location: `backend/models/MenuItem.js`
