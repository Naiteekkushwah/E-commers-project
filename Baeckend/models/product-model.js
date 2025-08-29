const mongoose = require('mongoose')
const productscema= new mongoose.Schema({
 
    Image:Buffer,
    name:String,
    price:Number,
    discount:{
        type:Number,
        default:0
    },
    bgcolor:String,
    panelcolor:String,
    textcolor:String, 
     isNewCollection: Boolean, // true for new collection 
     stock:Number,    
})
const productmodel = mongoose.model('productsmodel',productscema)
module.exports=productmodel