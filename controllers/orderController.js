const Order = require("../models/orderModel");

const getOrders = async (req, res) => {
    try {
        const data = await Order.getOrders();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const addOrder = async (req, res) => {
    try {
        const result = await Order.addOrder(req.body);

        res.status(201).json({
            message: "Order Placed Successfully",
            orderId: result.insertId
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const deleteOrder = async (req, res) => {
    try {
        const result = await Order.deleteOrder(req.params.id);

        res.json({
            message: "Order Deleted Successfully",
            affectedRows: result.affectedRows
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getOrders,
    addOrder,
    deleteOrder
};