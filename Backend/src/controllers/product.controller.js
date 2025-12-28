const Product = require('../models/Product');
const productService = require('../services/product.service');

exports.createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (err) {
        next(err);
    }
};

exports.getAllProducts = async (req, res, next) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        next(err);
    }
};

exports.updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(product);
    } catch (err) {
        next(err);
    }
};

exports.deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json({ message: 'Product deleted' });
    } catch (err) {
        next(err);
    }
};

exports.purchaseProduct = async (req, res, next) => {
    try {
        const { quantity } = req.body;

        const product = await productService.purchaseProduct(
            req.params.id,
            quantity
        );

        res.json(product);
    } catch (err) {
        next(err);
    }
};

exports.restockProduct = async (req, res, next) => {
    try {
        const { quantity } = req.body;

        const product = await productService.restockProduct(
            req.params.id,
            quantity,
            req.user
        );

        res.json(product);
    } catch (err) {
        next(err);
    }
};

exports.searchProducts = async (req, res, next) => {
    try {
        const products = await productService.searchProducts(req.query);
        res.json(products);
    } catch (err) {
        next(err);
    }
};


exports.calculateAmount = async (req, res, next) => {
    try {
        const { quantity } = req.body;
        if (!quantity || quantity <= 0) {
            return res.status(400).json({ message: 'Invalid quantity' });
        }
        const product = await Product.findById(req.params.id).select('price');
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        const amount = product.price * quantity;
        res.json({
            id: product._id,
            price: product.price,
            amount
        });

    } catch (err) {
        next(err);
    }

};
