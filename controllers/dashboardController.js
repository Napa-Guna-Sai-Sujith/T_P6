const Dashboard = require("../models/dashboardModel");

const getDashboard = async (req, res, next) => {
    try {
        const data = await Dashboard.getDashboard();
        res.status(200).json(data);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getDashboard
};