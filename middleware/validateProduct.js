const validateProduct = (req, res, next) => {
    const { pname, category, price, stock } = req.body;

    if (!pname || !category || price == null || stock == null) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (price <= 0) {
        return res.status(400).json({
            message: "Price must be greater than 0"
        });
    }

    if (stock < 0) {
        return res.status(400).json({
            message: "Stock cannot be negative"
        });
    }

    next();
};

module.exports = validateProduct;