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
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const product_1 = __importDefault(require("./db/models/product"));
const Cart_1 = __importDefault(require("./db/models/Cart"));
dotenv_1.default.config();
const MONGO_URL = process.env.MONGO_URL;
const seedProducts = [
    {
        name: "Wireless Headphones",
        price: 1999,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTH535GzvGMeMFLCdw9D6QCBpzYLQ5X1jgiUywfqgfqm0A13JAnby-ss7YniXo2s91N8Nxa8G-V22avAOBiQcNpDx7JJn3RIdIpFXYW0ekEcZ1nLV7ZOFq7-g",
        description: "Noise-cancelling wireless headphones with deep bass and 20-hour battery life."
    },
    {
        name: "Smart Watch",
        price: 2999,
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTf8sNWYbkl4s4ld_jLW63d5uSRp1EZt2aM0M1h1TfBr2e5mntkRRVjl-28htr3cylXAW5KYXMEcw4lG6PquxK1ksLB4UelW5DJiJzC_V8",
        description: "Track your fitness, heart rate, and notifications with this sleek smart watch."
    },
    {
        name: "Bluetooth Speaker",
        price: 1499,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSMSNrXRqsafrjjuRIpnOZ3cJbQnpltpiPnCq_jhBMyXJYq7TTU6ZgI1IuXnq3CaTn79hurolJhut8KaOh-Sr-bQ6mtjkSVrdD_IF45v0ilawe-OT6JWdTa6Q",
        description: "Compact portable speaker with powerful sound and waterproof design."
    },
    {
        name: "Running Shoes",
        price: 2499,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQPkN6MmGAOSA5xN84pHtQ2PjbTzaOZ9u5rLWVa2eydplSEga7xrb3B9cBxuqban047-gp_n2L3YmtOtxYyHmrqqvcvB6Iwd20I5v0ZFTSzgK1uev7U3Pui",
        description: "Lightweight, breathable shoes designed for comfort and performance."
    },
    {
        name: "T-Shirt",
        price: 499,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSfBTbo4ctpEkvHKZKDlnAvCtJ2oX4c8VXGd5PuyK-onr-J17o2b9rfFpiWQtozIsxdmAUrKIvN8KDGArYpdSbhG9h78SUakCiPvr8cFiTJlGygyV729TR145A",
        description: "Soft cotton crew neck t-shirt with a relaxed, everyday fit."
    }
];
function seedDB() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield mongoose_1.default.connect(MONGO_URL);
            console.log("MONGO DB Connected");
            // clear existing data
            yield product_1.default.deleteMany({});
            yield Cart_1.default.deleteMany({});
            const products = yield product_1.default.insertMany(seedProducts);
            console.log(`Inserted ${products.length}`);
            console.log("✅ Inserted sample cart items");
            console.log("🎉 Seeding completed");
            process.exit();
        }
        catch (e) {
            console.error("Error Seeding data", e);
        }
    });
}
seedDB();
