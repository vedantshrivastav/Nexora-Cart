import express from 'express'
import product from '../db/models/product'
import Cart from '../db/models/Cart'
const router = express.Router()

export interface ProductType {
  _id: string;
  name: string;
  price: number;
  image: string;
}

// Endpoints
// get the product
router.get('/products',async(req,res) => {
    try{
        const products = await product.find({})
        res.status(200).json({products})
    }
    catch(e){
        console.error('Error fetching product from the database',e)
        res.status(500).json({message : "Server Error while fetching products"})
    }
})

// add an item to the cart
    router.post('/add-item',async(req,res) => {
        try{
            const {userId,product_id,qty} = req.body
            console.log('this is the session_id',userId,"this is the type",typeof userId)
            if(!product_id || !userId){
                return res.status(400).json({message : "Product Id or user Id is required"})
            }
            
            const existing_item = await Cart.findOne({product_id,userId})
            if(existing_item){
                existing_item.qty += qty
                await existing_item.save()
                return res.status(200).json({message : "Quantity Updated",cartItem : existing_item})
            }
            const new_item = await Cart.create({userId,product_id,qty})
            return res.status(200).json({message : "Item added to cart",cartItem : new_item})
        }
        catch(e){
            console.error("Error adding item to card",e)
            return res.status(500).json({message : "Server error while adding to the cart"})
        }
    })

//fetch all the items and calculate the total price
router.get('/items', async (req, res) => {
  try {
    console.log("in the get items api")
    const {userId} = req.query;
    if(!userId){
        return res.status(400).json({message : "UserId is required"})
    }
    const items = await Cart.find({userId}).populate("product_id") // so we get price
    
    console.log("this is the items",items)
    // Calculate total price
    const total_price = items.reduce((sum, item) => {
      //@ts-ignore
      return sum + item.product_id.price * item.qty;
    }, 0);

    return res.status(200).json({ items, total_price });

  } catch (err) {
    console.error("Error fetching cart items:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Delete an item from the cart
router.delete('/item/:id',async(req,res) => {
    try{
        const {id} = req.params
        const session_id = req.query.session_id
        if(!session_id){
            return res.status(400).json({message : 'session_id is required'})
        }
        const deletedItems = await Cart.findOneAndDelete({id,session_id})
        if(!deletedItems){
            return res.status(400).json({message : "Cart Item not found"})
        }
        return res.status(200).json({message : "Item deleted Successfully",deletedItems})
    }
    catch(e){
        console.error("Error deleting item",e)
        res.status(500).json({message : "Server Error"})
    }
})

router.post("/checkout", async (req, res) => {
  try {
    const { userId, name, email } = req.body;
    if (!userId|| !name || !email) return res.status(400).json({ message: "session_id, name and email required" });

    const items = await Cart.find({ userId }).populate("product_id");
    //@ts-ignore
    const total_price = items.reduce((sum, it) => sum + (it.product_id?.price || 0) * it.qty, 0);

    // mock receipt
    const receipt = { orderId: `ORDER-${Date.now()}`, total: total_price, timestamp: new Date(), name, email };

    // remove cart items for the session
    await Cart.deleteMany({ userId });

    return res.status(200).json({ success: true, receipt });
  } catch (err) {
    console.error("Checkout error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});


export default router