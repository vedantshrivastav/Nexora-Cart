"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const product_1 = __importDefault(require("../db/models/product"));
const Cart_1 = __importDefault(require("../db/models/Cart"));
const router = express_1.default.Router();
// Endpoints
// get the product
router.get('/products', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const products = yield product_1.default.find({});
        res.status(200).json({ products });
    }
    catch (e) {
        console.error('Error fetching product from the database', e);
        res.status(500).json({ message: "Server Error while fetching products" });
    }
}));
// add an item to the cart
router.post('/add-item', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { userId, product_id, qty } = req.body;
        console.log('this is the session_id', userId, "this is the type", typeof userId);
        if (!product_id || !userId) {
            return res.status(400).json({ message: "Product Id or user Id is required" });
        }
        const existing_item = yield Cart_1.default.findOne({ product_id, userId });
        if (existing_item) {
            existing_item.qty += qty;
            yield existing_item.save();
            return res.status(200).json({ message: "Quantity Updated", cartItem: existing_item });
        }
        const new_item = yield Cart_1.default.create({ userId, product_id, qty });
        return res.status(200).json({ message: "Item added to cart", cartItem: new_item });
    }
    catch (e) {
        console.error("Error adding item to card", e);
        return res.status(500).json({ message: "Server error while adding to the cart" });
    }
}));
//fetch all the items and calculate the total price
router.get('/items', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log("in the get items api");
        const { userId } = req.query;
        if (!userId) {
            return res.status(400).json({ message: "UserId is required" });
        }
        const items = yield Cart_1.default.find({ userId }).populate("product_id"); // so we get price
        console.log("this is the items", items);
        // Calculate total price
        const total_price = items.reduce((sum, item) => {
            //@ts-ignore
            return sum + item.product_id.price * item.qty;
        }, 0);
        return res.status(200).json({ items, total_price });
    }
    catch (err) {
        console.error("Error fetching cart items:", err);
        return res.status(500).json({ message: "Server error" });
    }
}));
// Delete an item from the cart
router.delete('/item/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const session_id = req.query.session_id;
        if (!session_id) {
            return res.status(400).json({ message: 'session_id is required' });
        }
        const deletedItems = yield Cart_1.default.findOneAndDelete({ id, session_id });
        if (!deletedItems) {
            return res.status(400).json({ message: "Cart Item not found" });
        }
        return res.status(200).json({ message: "Item deleted Successfully", deletedItems });
    }
    catch (e) {
        console.error("Error deleting item", e);
        res.status(500).json({ message: "Server Error" });
    }
}));
router.post("/checkout", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { userId, name, email } = req.body;
        if (!userId || !name || !email)
            return res.status(400).json({ message: "session_id, name and email required" });
        const items = yield Cart_1.default.find({ userId }).populate("product_id");
        //@ts-ignore
        const total_price = items.reduce((sum, it) => { var _a; return sum + (((_a = it.product_id) === null || _a === void 0 ? void 0 : _a.price) || 0) * it.qty; }, 0);
        // mock receipt
        const receipt = { orderId: `ORDER-${Date.now()}`, total: total_price, timestamp: new Date(), name, email };
        // remove cart items for the session
        yield Cart_1.default.deleteMany({ userId });
        return res.status(200).json({ success: true, receipt });
    }
    catch (err) {
        console.error("Checkout error:", err);
        return res.status(500).json({ message: "Server error" });
    }
}));
exports.default = router;
