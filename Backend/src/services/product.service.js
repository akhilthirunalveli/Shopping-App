const Product = require('../models/Product');

const purchaseProduct = async (productId, purchaseQty) => {
    const product = await Product.findById(productId);

    if (!product) throw new Error('Product not found');
    if (product.quantity <= 0) throw new Error('Out of stock');
    if (purchaseQty > product.quantity) throw new Error('Insufficient stock');

    product.quantity -= purchaseQty;
    await product.save();

    return product;
};

const restockProduct = async (productId, restockQty, user) => {
    if (!user || user.role !== 'admin') {
        throw new Error('Admin access required');
    }

    if (restockQty <= 0) {
        throw new Error('Invalid restock quantity');
    }

    const product = await Product.findById(productId);
    if (!product) throw new Error('Product not found');

    product.quantity += restockQty;
    await product.save();

    return product;
};

const searchProducts = async ({ name, category, minPrice, maxPrice }) => {
    const query = {};

    if (name) {
        query.name = { $regex: name, $options: 'i' };
    }

    if (category) {
        query.category = category;
    }

    if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    return Product.find(query);
};

module.exports = {
    purchaseProduct,
    restockProduct,
    searchProducts,
};
