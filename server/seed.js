require("dotenv").config();

const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./data/products");

const updateSpaces = async () => {
    try {
        await connectDB();

        for (const product of products) {
            await Product.updateOne(
                { id: product.id },
                { $set: { spaces: product.spaces } }
            );
        }

        console.log("Product spaces updated successfully!");

        process.exit(0);
    } catch (error) {
        console.error("Update failed:", error.message);
        process.exit(1);
    }
};

updateSpaces();