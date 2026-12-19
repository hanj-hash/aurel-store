const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            required: true,
            unique: true
        },

        slug: {
            type: String,
            required: true,
            unique: true
        },

        name: {
            type: String,
            required: true
        },

        category: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true
        },

        mrp: {
            type: Number,
            default: null
        },

        rating: {
            type: Number,
            default: 0
        },

        reviews: {
            type: Number,
            default: 0
        },

        stock: {
            type: Number,
            required: true,
            default: 0
        },

        image: {
            type: String,
            required: true
        },

        badge: {
            type: String,
            default: null
        },

        description: {
            type: String,
            required: true
        },

        care: {
            type: mongoose.Schema.Types.Mixed,
            default: null
        },

        bundleItems: {
            type: [Number],
            default: []
        },

        spaces: {
    type: [String],
    default: []
}
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Product", productSchema);