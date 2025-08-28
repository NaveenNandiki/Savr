const mongoose = require('mongoose');

// Create the product schema
const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true
    },
    category: {
        type: [{
            type: String,
            enum: ['veg', 'non-veg']
        }]
    },
    image: {
        type: String,
    },
    bestSeller: {
        type: String
    },
    description: {
        type: String
    },

    // Reference to the Firm model
    firm: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Firm'
    }]
});

// Create the Product model
const Product = mongoose.model('Product',productSchema);
// Export the Product model
module.exports = Product;