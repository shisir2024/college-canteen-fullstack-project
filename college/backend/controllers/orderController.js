const Order = require('../models/Order');
const Notification = require('../models/Notification');

exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      userId: req.user._id,
      items: req.body.items,
      totalAmount: req.body.totalAmount,
      paymentMethod: req.body.paymentMethod || 'cash',
      paymentStatus: req.body.paymentStatus || 'pending'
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
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const orders = await Order.find({ userId: req.user._id })
      .sort('-createdAt')
      .skip(skip)
      .limit(limit);

    const total = await Order.countDocuments({ userId: req.user._id });

    res.json({
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    const skip = (page - 1) * limit;

    const filter = {};
    if (status && status !== 'all') {
      filter.status = status;
    }

    const orders = await Order.find(filter)
      .populate('userId', 'name email')
      .sort('-createdAt')
      .skip(skip)
      .limit(limit);

    const total = await Order.countDocuments(filter);

    res.json({
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const updateData = { status: req.body.status };

    // Record when preparation starts so RealTimeTracker can calculate progress
    if (req.body.status === 'preparing') {
      updateData.preparationStartTime = new Date();
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate('userId', 'name email');

    // Create Notification
    await Notification.create({
      userId: order.userId._id,
      message: `Your order #${order._id.toString().slice(-6)} status updated to: ${req.body.status}`,
      type: 'order_update',
      orderId: order._id
    });

    req.app.get('io').emit('orderStatusUpdate', order);
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    if (order.status !== 'pending')
      return res.status(400).json({ message: 'Only pending orders can be cancelled' });
    order.status = 'cancelled';
    await order.save();
    req.app.get('io').emit('orderStatusUpdate', order);
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
