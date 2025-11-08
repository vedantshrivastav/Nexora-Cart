"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const CartItem = new mongoose_1.default.Schema({
    userId: { type: String, required: true },
    product_id: { type: mongoose_1.default.Schema.Types.ObjectId, ref: "Product", required: true },
    qty: { type: Number, min: 1, default: 1, required: true },
});
exports.default = mongoose_1.default.model("Cart", CartItem);
