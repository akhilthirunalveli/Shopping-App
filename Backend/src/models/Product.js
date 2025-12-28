const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
        },
        // Optional: Add image URL in the future, for now keeping it simple as per original
    },
    { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
