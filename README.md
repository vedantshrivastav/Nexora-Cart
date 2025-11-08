Mock E-Commerce Cart (Vibe Commerce Internship Assignment)

A full-stack shopping cart web app built for the Vibe Commerce Internship Assignment.
This project demonstrates frontend–backend integration, API handling, and database persistence for a basic e-commerce flow.

🚀 Tech Stack
🖥️ Frontend

React + Vite + TypeScript

Clerk Authentication

React Router for navigation

Axios for API calls

TailwindCSS + ShadCN UI for modern styling

⚙️ Backend

Node.js + Express.js

MongoDB + Mongoose for data storage

REST APIs for product, cart, and checkout handling

🧩 Features

✅ Display products grid (with image, name, price, and “Add to Cart” button)
✅ Cart view — show all added items, quantity, subtotal, and remove option
✅ Checkout page — form with name/email and order summary
✅ Mock checkout — generates a fake receipt with order ID and timestamp
✅ Clerk authentication for user sessions
✅ Database persistence (cart tied to logged-in user)
✅ Responsive UI across devices

Screenshots
Landing page
![alt text](<Screenshot (118).png>)
Home page/products page
![alt text](<Screenshot (119)-1.png>)
Cart page
![alt text](<Screenshot (120).png>)
Checkout page
![alt text](<Screenshot (121).png>)
Order Summary page
![alt text](<Screenshot (122).png>)

PROJECT OVERALL STRUCTURE
📦 Nexora Cart
├── backend
│ ├── models/
│ ├── routes/
│ ├── db/
│ ├── server.js
│ └── package.json
│
├── frontend
│ ├── src/
│ ├── public/
│ ├── vite.config.ts
│ └── package.json
│
└── README.md

⚙️ Setup Instructions
🧠 1. Clone Repository
git clone https://github.com/vedantshrivastav/Nexora-Cart.git
cd mock-ecom-cart

🧱 2. Backend Setup
cd backend
npm install
npm run dev

Make sure MongoDB is running locally or provide a connection string in .env:

MONGO_URI=mongodb://127.0.0.1:27017/ecomcart
PORT=3000

💻 3. Frontend Setup
cd ../frontend
npm install
npm run dev

🔑 4. Clerk Setup (Frontend)

Create a .env file inside /frontend:

VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

🧾 API Endpoints
Products
Method Endpoint Description
GET /api/products Fetch all products
Cart
Method Endpoint Description
POST /api/cart Add product { productId, qty, userId }
GET /api/cart Get all cart items for a user
DELETE /api/cart/:id Remove item from cart
Checkout
Method Endpoint Description
POST /api/checkout Generate mock order receipt (total, timestamp)
