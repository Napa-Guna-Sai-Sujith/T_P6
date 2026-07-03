const Product = require("../models/productModel");

const getAllProducts = async (req, res, next) => {
    try {
        const products = await Product.getAllProducts();
        res.status(200).json(products);
    } catch (err) {
        next(err);
    }
};

const getProductById = async (req, res, next) => {
    try {
        const id = req.params.id;

        const product = await Product.getProductById(id);

        if (!product || product.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json(product[0]);
    } catch (err) {
        next(err);
    }
};

const addProduct = async (req, res, next) => {
    try {
        const result = await Product.addProduct(req.body);

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            productId: result.insertId
        });
    } catch (err) {
        next(err);
    }
};

const updateProduct = async (req, res, next) => {
    try {
        const id = req.params.id;

        const result = await Product.updateProduct(id, req.body);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully"
        });
    } catch (err) {
        next(err);
    }
};

const deleteProduct = async (req, res, next) => {
    try {
        const id = req.params.id;

        const result = await Product.deleteProduct(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });
    } catch (err) {
        next(err);
    }
};

const searchProduct = async (req, res, next) => {
    try {
        const { name } = req.query;

        const products = await Product.searchProduct(name || "");

        res.status(200).json(products);
    } catch (err) {
        next(err);
    }
};

const getCategory = async (req, res, next) => {
    try {
        const category = req.params.category;

        const products = await Product.getCategory(category);

        res.status(200).json(products);
    } catch (err) {
        next(err);
    }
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