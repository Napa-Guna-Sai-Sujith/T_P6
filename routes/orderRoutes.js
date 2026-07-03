const express = require("express");

const router = express.Router();

const OrderController = require("../controllers/orderController");

router.get("/", OrderController.getOrders);

router.post("/", OrderController.addOrder);

router.delete("/:id", OrderController.deleteOrder);

module.exports = router;