const db = require("../config/db");

const getAllProducts = async () => {
    const [rows] = await db.query("SELECT * FROM product");
    return rows;
};

const getProductById = async (id) => {
    const [rows] = await db.query(
        "SELECT * FROM product WHERE product_id=?",
        [id]
    );
    return rows;
};

const addProduct = async (product) => {
    const { pname, category, price, stock } = product;

    const [result] = await db.query(
        "INSERT INTO product(pname,category,price,stock) VALUES(?,?,?,?)",
        [pname, category, price, stock]
    );

    return result;
};

const updateProduct = async (id, product) => {
    const { pname, category, price, stock } = product;

    const [result] = await db.query(
        "UPDATE product SET pname=?, category=?, price=?, stock=? WHERE product_id=?",
        [pname, category, price, stock, id]
    );

    return result;
};

const deleteProduct = async (id) => {
    const [result] = await db.query(
        "DELETE FROM product WHERE product_id=?",
        [id]
    );

    return result;
};

const searchProduct = async (name) => {
    const [rows] = await db.query(
        "SELECT * FROM product WHERE pname LIKE ?",
        [`%${name}%`]
    );

    return rows;
};

const getCategory = async (category) => {
    const [rows] = await db.query(
        "SELECT * FROM product WHERE category=?",
        [category]
    );

    return rows;
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    searchProduct,
    getCategory
};