const vendorController = require('../controllers/vendorController');
const express =require('express');

const router = express.Router();

// Vendor registration route
router.post('/register', vendorController.vendorRegister);

// Vendor login route
router.post('/login', vendorController.vendorLogin); 

// Get all vendors route
router.get('/all-vendors', vendorController.getAllVendors);

// Get a single vendor by ID route
router.get('/single-vendor/:id', vendorController.getVendorById)

// Export the router
module.exports = router;