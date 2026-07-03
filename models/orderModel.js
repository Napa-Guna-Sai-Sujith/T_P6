const db = require("../config/db");

const getOrders = async () => {
    const [rows] = await db.query(
        `SELECT
        o.order_id,
        c.cname,
        p.pname,
        o.quantity,
        o.total_price,
        o.order_date
        FROM orders o
        JOIN customer c
        ON o.customer_id=c.customer_id
        JOIN product p
        ON o.product_id=p.product_id`
    );

    return rows;
};

const addOrder = async (order) => {
    const { customer_id, product_id, quantity, total_price } = order;

    const [result] = await db.query(
        "INSERT INTO orders(customer_id,product_id,quantity,total_price) VALUES(?,?,?,?)",
        [customer_id, product_id, quantity, total_price]
    );

    return result;
};

const deleteOrder = async (id) => {
    const [result] = await db.query(
        "DELETE FROM orders WHERE order_id=?",
        [id]
    );

    return result;
};

module.exports = {
    getOrders,
    addOrder,
    deleteOrder
};