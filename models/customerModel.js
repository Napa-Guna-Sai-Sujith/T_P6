const db = require("../config/db");

const getCustomers = async () => {
    const [rows] = await db.query("SELECT * FROM customer");
    return rows;
};

const getCustomerById = async (id) => {
    const [rows] = await db.query(
        "SELECT * FROM customer WHERE customer_id=?",
        [id]
    );
    return rows;
};

const addCustomer = async (customer) => {
    const { cname, email, phone, address } = customer;

    const [result] = await db.query(
        "INSERT INTO customer(cname,email,phone,address) VALUES(?,?,?,?)",
        [cname, email, phone, address]
    );

    return result;
};

const updateCustomer = async (id, customer) => {
    const { cname, email, phone, address } = customer;

    const [result] = await db.query(
        "UPDATE customer SET cname=?, email=?, phone=?, address=? WHERE customer_id=?",
        [cname, email, phone, address, id]
    );

    return result;
};

const deleteCustomer = async (id) => {
    const [result] = await db.query(
        "DELETE FROM customer WHERE customer_id=?",
        [id]
    );

    return result;
};

module.exports = {
    getCustomers,
    getCustomerById,
    addCustomer,
    updateCustomer,
    deleteCustomer
};