const Customer = require("../models/customerModel");

const getCustomers = async (req, res) => {
    try {
        const data = await Customer.getCustomers();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getCustomerById = async (req, res) => {
    try {
        const data = await Customer.getCustomerById(req.params.id);

        if (data.length === 0) {
            return res.status(404).json({ message: "Customer Not Found" });
        }

        res.json(data[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const addCustomer = async (req, res) => {
    try {
        const result = await Customer.addCustomer(req.body);

        res.status(201).json({
            message: "Customer Added Successfully",
            customerId: result.insertId
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const updateCustomer = async (req, res) => {
    try {
        const result = await Customer.updateCustomer(req.params.id, req.body);

        res.json({
            message: "Customer Updated Successfully",
            affectedRows: result.affectedRows
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const deleteCustomer = async (req, res) => {
    try {
        const result = await Customer.deleteCustomer(req.params.id);

        res.json({
            message: "Customer Deleted Successfully",
            affectedRows: result.affectedRows
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getCustomers,
    getCustomerById,
    addCustomer,
    updateCustomer,
    deleteCustomer
};