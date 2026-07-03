const express = require("express");

const router = express.Router();

const CustomerController = require("../controllers/customerController");

router.get("/", CustomerController.getCustomers);

router.get("/:id", CustomerController.getCustomerById);

router.post("/", CustomerController.addCustomer);

router.put("/:id", CustomerController.updateCustomer);

router.delete("/:id", CustomerController.deleteCustomer);

module.exports = router;    