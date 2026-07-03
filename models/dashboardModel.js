const db = require("../config/db");

const getDashboard = async () => {
    const [[products]] = await db.query(
        "SELECT COUNT(*) AS totalProducts FROM product"
    );

    const [[customers]] = await db.query(
        "SELECT COUNT(*) AS totalCustomers FROM customer"
    );

    const [[orders]] = await db.query(
        "SELECT COUNT(*) AS totalOrders FROM orders"
    );

    const [[revenue]] = await db.query(
        "SELECT IFNULL(SUM(total_price),0) AS totalRevenue FROM orders"
    );

    const [[priceStats]] = await db.query(
        "SELECT AVG(price) AS averagePrice, MAX(price) AS highestPrice, MIN(price) AS lowestPrice FROM product"
    );

    return {
        totalProducts: products.totalProducts,
        totalCustomers: customers.totalCustomers,
        totalOrders: orders.totalOrders,
        totalRevenue: revenue.totalRevenue,
        averagePrice: Number(priceStats.averagePrice).toFixed(2),
        highestPrice: priceStats.highestPrice,
        lowestPrice: priceStats.lowestPrice
    };
};

module.exports = {
    getDashboard
};