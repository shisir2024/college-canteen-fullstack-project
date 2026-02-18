const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      userId: req.user._id,
      items: req.body.items,
      totalAmount: req.body.totalAmount
    });

    const populatedOrder = await Order.findById(order._id).populate('userId', 'name email');
    
    // Emit to staff
    req.app.get('io').emit('newOrder', populatedOrder);
    
    res.status(201).json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort('-createdAt');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'name email').sort('-createdAt');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    ).populate('userId', 'name email');

    // Emit to student
    req.app.get('io').emit('orderStatusUpdate', order);
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
