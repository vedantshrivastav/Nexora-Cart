import mongoose from "mongoose";
const CartItem = new mongoose.Schema({
    userId : {type : String,required : true},
    product_id : {type : mongoose.Schema.Types.ObjectId,ref:"Product",required : true},
    qty : {type : Number,min : 1,default : 1,required : true},
})

export default mongoose.model("Cart",CartItem)