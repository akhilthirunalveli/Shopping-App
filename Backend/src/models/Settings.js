const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
    {
        storeName: {
            type: String,
            default: 'My Shop',
        },
        bannerUrl: {
            type: String,
            default: '', // Placeholder or empty
        },
        logoUrl: {
            type: String,
            default: '', // Placeholder or empty
        },
        welcomeText: {
            type: String,
            default: 'Welcome to our shop!',
        },
        primaryColor: {
            type: String,
            default: '#FF9324',
        },
        bannerColor: {
            type: String,
            default: '#0f172a',
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);

