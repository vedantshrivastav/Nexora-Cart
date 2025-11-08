import mongoose from "mongoose";
import dotenv from 'dotenv';
import product from "./db/models/product";
import Cart from "./db/models/Cart";
dotenv.config()
const MONGO_URL = process.env.MONGO_URL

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


async function seedDB(){
    try{
        await mongoose.connect(MONGO_URL!)
        console.log("MONGO DB Connected")
        // clear existing data
        await product.deleteMany({})
        await Cart.deleteMany({})
        const products = await product.insertMany(seedProducts)
        console.log(`Inserted ${products.length}`)
         console.log("✅ Inserted sample cart items");

        console.log("🎉 Seeding completed");
        process.exit();
    }
    catch(e){
        console.error("Error Seeding data",e)
    }
}

seedDB()