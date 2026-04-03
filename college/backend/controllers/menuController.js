const MenuItem = require('../models/MenuItem');
const Review = require('../models/Review');
const Order = require('../models/Order');

exports.getMenu = async (req, res) => {
  try {
    const items = await MenuItem.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getItemById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const menuItemId = req.params.id;
    const userId = req.user._id;

    // Check if user has ordered this item and the order is completed
    const hasOrdered = await Order.findOne({
      userId,
      status: 'completed',
      'items.menuItem': menuItemId
    });

    if (!hasOrdered) {
      return res.status(403).json({ message: 'You can only review items you have previously ordered.' });
    }

    const review = await Review.create({
      user: userId,
      menuItem: menuItemId,
      rating,
      comment
    });

    // Update the MenuItem stats
    const reviews = await Review.find({ menuItem: menuItemId });
    const numReviews = reviews.length;
    const avgRating = reviews.reduce((acc, item) => item.rating + acc, 0) / numReviews;

    await MenuItem.findByIdAndUpdate(menuItemId, {
      rating: avgRating,
      reviews: numReviews
    });

    res.status(201).json(review);
  } catch (error) {
    // Handle unique constraint error (user already reviewed)
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already reviewed this item' });
    }
    res.status(500).json({ message: error.message });
  }
};

exports.getItemReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ menuItem: req.params.id })
      .populate('user', 'name')
      .sort('-createdAt');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
